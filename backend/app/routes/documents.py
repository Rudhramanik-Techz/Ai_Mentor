from fastapi import APIRouter, File, HTTPException, UploadFile

from app.config import settings
from app.models.schemas import DocumentInfo, DocumentListResponse, DocumentUploadResponse
from app.rag.chunker import chunk_pages
from app.rag.document_loader import PdfExtractionError, extract_pages
from app.rag.vector_store import vector_store

router = APIRouter(prefix="/api/documents", tags=["documents"])


@router.post("/upload", response_model=DocumentUploadResponse)
async def upload_document(file: UploadFile = File(...)):
    if file.content_type != "application/pdf" and not (file.filename or "").lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    file_bytes = await file.read()

    if len(file_bytes) == 0:
        raise HTTPException(status_code=400, detail="The uploaded file is empty.")

    if len(file_bytes) > settings.MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Maximum size is {settings.MAX_UPLOAD_MB}MB.",
        )

    try:
        pages = extract_pages(file_bytes)
    except PdfExtractionError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc

    filename = file.filename or "document.pdf"
    chunks = chunk_pages(pages, filename)

    if not chunks:
        raise HTTPException(status_code=422, detail="No content could be chunked from this PDF.")

    try:
        doc_info = vector_store.add_documents(filename, chunks)
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Failed to index the document.") from exc

    return DocumentUploadResponse(document=DocumentInfo(**doc_info))


@router.get("", response_model=DocumentListResponse)
async def list_documents():
    docs = vector_store.list_documents()
    return DocumentListResponse(documents=[DocumentInfo(**d) for d in docs])


@router.delete("/{document_id}")
async def delete_document(document_id: str):
    removed = vector_store.remove_document(document_id)
    if not removed:
        raise HTTPException(status_code=404, detail="Document not found.")
    return {"status": "deleted", "id": document_id}
