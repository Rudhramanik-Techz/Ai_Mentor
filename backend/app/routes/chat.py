from fastapi import APIRouter, HTTPException

from app.llm.groq_client import GroqConfigError, GroqRateLimitError, GroqRequestError, send_chat
from app.llm import prompts
from app.models.schemas import ChatRequest, ChatResponse, Source
from app.rag.retriever import format_context, retrieve, sources_from_chunks
from app.rag.vector_store import vector_store

router = APIRouter(prefix="/api", tags=["chat"])

NO_DOCUMENTS_MESSAGE = "Upload a document first to use My Documents mode."
NO_RELEVANT_CONTEXT_MESSAGE = (
    "I couldn't find enough relevant information in your uploaded documents to answer that. "
    "Try asking about a topic covered in your uploaded documents."
)


def _build_base_prompt(req: ChatRequest) -> str:
    if req.request_type == "explain":
        return prompts.build_explain_like_prompt(req.topic, req.teaching_level)
    if req.request_type == "practice":
        return prompts.build_practice_prompt(req.topic or req.question, req.subtopic)
    if req.request_type == "interview_question":
        return prompts.build_interview_question_prompt(
            req.topic or "General", req.difficulty or "Beginner", req.asked_so_far
        )
    if req.request_type == "interview_evaluate":
        return prompts.build_interview_evaluation_prompt(
            req.topic or "General",
            req.difficulty or "Beginner",
            req.interview_question or "",
            req.student_answer or "",
        )
    return prompts.build_learn_prompt(req.topic)


def _wrap_grounded(req: ChatRequest, base_prompt: str, context: str) -> str:
    if req.request_type in ("practice",):
        return prompts.wrap_practice_with_context(base_prompt, context)
    if req.request_type in ("interview_question", "interview_evaluate"):
        return prompts.wrap_interview_with_context(base_prompt, context)
    return prompts.wrap_with_context(base_prompt, context)


def _user_message(req: ChatRequest) -> str:
    if req.request_type == "practice":
        return f"Generate 5 practice questions for {req.topic or req.question}."
    if req.request_type == "interview_question":
        return "Ask the next interview question."
    if req.request_type == "interview_evaluate":
        return "Evaluate my answer."
    return req.question


@router.post("/chat", response_model=ChatResponse)
async def chat(req: ChatRequest):
    base_prompt = _build_base_prompt(req)
    sources: list[Source] = []
    system_prompt = base_prompt
    grounded = False

    if req.mode == "documents":
        if not vector_store.list_documents():
            return ChatResponse(answer=NO_DOCUMENTS_MESSAGE, sources=[], grounded=False)

        retrieval_query = req.question
        if req.request_type == "practice":
            retrieval_query = f"{req.topic or ''} {req.subtopic or ''}".strip() or req.question
        elif req.request_type in ("interview_question", "interview_evaluate"):
            retrieval_query = req.interview_question or req.topic or req.question

        chunks = retrieve(retrieval_query)

        if not chunks:
            return ChatResponse(answer=NO_RELEVANT_CONTEXT_MESSAGE, sources=[], grounded=False)

        context = format_context(chunks)
        system_prompt = _wrap_grounded(req, base_prompt, context)
        sources = [Source(**s) for s in sources_from_chunks(chunks)]
        grounded = True

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": _user_message(req)},
    ]

    try:
        answer = await send_chat(messages)
    except GroqConfigError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except GroqRateLimitError as exc:
        raise HTTPException(status_code=429, detail=str(exc)) from exc
    except GroqRequestError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc

    return ChatResponse(answer=answer, sources=sources, grounded=grounded)
