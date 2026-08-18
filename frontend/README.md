# AI Learning Mentor — RAG-powered adaptive learning assistant

An AI-powered learning mentor that teaches, quizzes, and interviews students on technical
topics — and can now **learn from the student's own study material**. Upload a PDF, and the
mentor retrieves relevant sections from it (via a real RAG pipeline) before answering, so its
explanations are grounded in what you actually gave it, with visible citations.

## Features

- **AI teaching** across four modes: Learn, Practice, Interview, and Explain Like...
- **Document upload** — add your own PDFs (lecture notes, textbooks, interview prep, etc.)
- **Retrieval-Augmented Generation (RAG)** — questions are answered using retrieved chunks
  from your documents, not just the model's pretrained knowledge
- **Semantic search** over document chunks using Sentence Transformer embeddings + FAISS
- **Grounded answers** with an explicit fallback when the documents don't contain the answer
- **Source citations** — every grounded answer shows which document and page it came from
- **Adaptive explanations** — Beginner, 10-Year-Old, College Student, Interview Candidate,
  Software Developer
- **Practice mode** — AI-generated multiple-choice quizzes, optionally grounded in your docs
- **Interview mode** — simulated technical interviews with scored feedback, optionally
  grounded in your docs

## Architecture

```
React (Vite)
   │  fetch/XHR — never calls Groq directly
   ▼
FastAPI Backend
   │
   ├─ PDF upload → PyMuPDF text extraction → cleaning → chunking (with page metadata)
   ├─ Sentence Transformers (all-MiniLM-L6-v2) → embeddings
   ├─ FAISS → in-memory vector index
   │
   ▼
Question → embed → FAISS search → top-k relevant chunks
   ▼
Grounded prompt (mode instructions + retrieved context + question)
   ▼
Groq LLM (server-side only — GROQ_API_KEY never reaches the browser)
   ▼
Answer + sources
   ▼
React renders the answer and the source document/page citations
```

### Why RAG?

Instead of asking the LLM to answer only from its pretrained knowledge, the system retrieves
relevant information from user-provided learning material and gives that information to the
LLM as context. This means the mentor can teach from *your* notes, *your* textbook, or *your*
interview prep — and shows you exactly where each answer came from, instead of quietly
guessing.

## Project structure

```
.
├── src/                    # React frontend (Vite + Tailwind)
│   ├── services/api.js     # All backend HTTP calls live here
│   ├── context/DocumentsContext.jsx
│   ├── components/         # DocumentPanel, AnswerModeSelector, SourcesList, ...
│   └── pages/               # Dashboard, Learn, Practice, Interview, ExplainLike, Architecture
└── backend/
    └── app/
        ├── main.py          # FastAPI app, CORS, routers
        ├── routes/          # documents.py, chat.py
        ├── rag/             # document_loader, chunker, embeddings, vector_store, retriever
        ├── llm/             # groq_client.py, prompts.py
        ├── models/schemas.py
        └── config.py
```

## Running locally

### 1. Backend (FastAPI)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows
# source .venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
copy .env.example .env        # Windows: copy, macOS/Linux: cp
# then edit backend/.env and set GROQ_API_KEY

uvicorn app.main:app --reload --port 8000
```

The first request that touches the embedding model will download `all-MiniLM-L6-v2`
(~80MB) from Hugging Face — this can take a minute the first time.

### 2. Frontend (React + Vite)

```bash
npm install
copy .env.example .env   # or cp on macOS/Linux — VITE_API_BASE_URL defaults to http://localhost:8000
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

### 3. Try it

1. Open the app, expand the sidebar's **Knowledge Base** panel, and upload a PDF.
2. Wait for `✓ Indexed · N chunks` to appear next to the file name.
3. Go to Learn (or any mode) and switch **Answer Mode** to **My Documents**.
4. Ask a question covered by the PDF — the answer will cite the source page(s).
5. Ask something unrelated to the PDF — the mentor will say it doesn't have enough
   information, instead of guessing.

## Environment variables

**`backend/.env`**

```
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
CORS_ORIGINS=http://localhost:5173
EMBEDDING_MODEL=all-MiniLM-L6-v2
CHUNK_WORDS=650
CHUNK_OVERLAP_WORDS=80
TOP_K=4
MIN_RELEVANCE_SCORE=0.2
MAX_UPLOAD_MB=20
```

**`.env`** (frontend, project root)

```
VITE_API_BASE_URL=http://localhost:8000
```

The Groq API key exists **only** in `backend/.env` and is never sent to, or readable from,
the frontend. Both `.env` files are git-ignored; only the `.env.example` files are committed.

## Currently implemented

- FastAPI backend with a clean RAG pipeline (PyMuPDF → chunker → Sentence Transformers → FAISS)
- Multi-document upload, listing, and deletion (FAISS index rebuilt from remaining docs)
- Grounded chat endpoint with source citations, used by Learn, Explain Like, Practice, and
  Interview modes
- "General AI" vs "My Documents" answer mode, with a clear message when documents are
  required but missing, and a "not enough information" fallback when retrieval finds nothing
  relevant
- In-memory FAISS index and document metadata (no database)
- Basic file validation (PDF only, size limit, malformed/empty PDF handling)
- Friendly error handling end-to-end (missing API key, Groq failures, network errors, bad PDFs)

## Future improvements

- Persistent vector database (so documents survive a backend restart)
- Authentication and per-student profiles
- Learning analytics and personalized learning paths
- Chat/interview history persistence
- Voice interaction
- Multi-modal documents (images, slides, scanned/OCR'd PDFs)
- Production deployment (containerization, managed hosting, rate limiting)
- Reranking of retrieved chunks and hybrid (keyword + semantic) search

This is intentionally a prototype: no database, no auth, no persistent chat history.
Restarting the backend clears uploaded documents — that's by design for V1.
