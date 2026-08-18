from typing import Literal, Optional

from pydantic import BaseModel, Field

AnswerMode = Literal["general", "documents"]
TeachingLevel = Literal["beginner", "kid", "college", "interview", "developer"]
RequestType = Literal[
    "chat", "explain", "practice", "interview_question", "interview_evaluate"
]


class Source(BaseModel):
    document: str
    page: Optional[int] = None
    chunk_index: Optional[int] = None


class DocumentInfo(BaseModel):
    id: str
    filename: str
    status: Literal["indexed", "failed"]
    chunk_count: int


class DocumentUploadResponse(BaseModel):
    document: DocumentInfo


class DocumentListResponse(BaseModel):
    documents: list[DocumentInfo]


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=1)
    mode: AnswerMode = "general"
    teaching_level: Optional[TeachingLevel] = None
    request_type: RequestType = "chat"
    topic: Optional[str] = None

    # practice mode
    subtopic: Optional[str] = None

    # interview mode
    difficulty: Optional[str] = None
    asked_so_far: list[str] = Field(default_factory=list)
    interview_question: Optional[str] = None
    student_answer: Optional[str] = None


class ChatResponse(BaseModel):
    answer: str
    sources: list[Source] = Field(default_factory=list)
    grounded: bool = False
