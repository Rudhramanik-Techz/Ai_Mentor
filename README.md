# AI Learning Mentor

AI Learning Mentor is an AI-powered mentoring app designed for students who want to learn technical concepts, practice problem-solving, prepare for interviews, and get explanations grounded in their own study material.

The project combines:

- a React frontend for student interaction
- a FastAPI backend for AI orchestration
- a Retrieval-Augmented Generation (RAG) pipeline that can use uploaded PDFs as knowledge sources
- Groq-hosted LLM responses for explanations, practice questions, and interview simulations

This project is built specifically for students and junior developers who want a personal AI mentor that can explain topics clearly, test understanding, and adapt to the user's study materials.

---

## Why this project exists

Students often face these problems:

- they need simple explanations of hard technical topics
- they want practice questions to check understanding
- they need mock interview preparation
- they want answers based on their own lecture notes or textbooks
- they need a mentor that explains concepts in a patient and approachable way

AI Learning Mentor solves these by turning the app into a study assistant that can:

- teach a concept in a beginner-friendly way
- explain it like a software developer, interview candidate, or 10-year-old
- generate practice questions with answers and explanations
- simulate technical interview rounds
- search uploaded course materials or PDFs before answering

---

## Main purpose of the app

The app acts like a digital mentor for students using AI.

It helps students:

- understand technical subjects
- review notes and course material
- test knowledge using practice questions
- prepare for technical interviews
- ask questions in a conversational way
- get citations to source material from their own uploaded documents

---

## Project features

### 1. Learn Mode
This is the core learning mode.

Students can ask questions like:

- "Explain recursion in simple terms"
- "What is a hash map?"
- "How does SQL indexing work?"
- "Explain distributed systems in beginner terms"

The mentor responds with structured explanations and adapts to the topic and student level.

Use case:

- understanding new concepts
- clarifying doubts after lectures
- revising difficult topics

---

### 2. Practice Mode
This mode generates MCQ-based quizzes to test the student.

The app can create exercises such as:

- Java questions
- DSA practice sets
- SQL problem sets
- AI/ML conceptual questions
- OS and networking review questions

The mentor creates multiple-choice questions with varying levels of difficulty.

Use case:

- self-assessment
- revision before exams
- improving conceptual recall

---

### 3. Interview Mode
This mode simulates a real technical interview.

The student can choose:

- topic
- difficulty
- interview question flow

The mentor asks one question at a time and evaluates the student's answer.

It can provide:

- score or feedback
- strengths and weaknesses
- improvement guidance
- interview tips

Use case:

- preparing for campus placement interviews
- technical interview mock practice
- interview confidence building

---

### 4. Explain Like Mode
This mode rephrases the same concept for different audiences.

Examples of audience styles:

- beginner
- 10-year-old
- college student
- interview candidate
- software developer

This is useful when the same topic needs to be explained in different levels of complexity.

Use case:

- learning from scratch
- simplifying advanced material
- explaining technical topics to peers or juniors

---

### 5. Document Upload and RAG Knowledge Base
This is one of the most important features for students using their own material.

Students can upload PDFs such as:

- lecture notes
- textbook chapters
- interview prep material
- course handouts
- notes from class

The backend extracts text from the PDF, breaks it into chunks, embeds the text, and stores it in a vector database (FAISS).

When the student asks a question, the system searches the uploaded documents for relevant chunks and passes those to the LLM.

This makes the answers grounded in the student's own material rather than only generic knowledge.

Use case:

- learning from personal notes
- using teacher-provided materials
- asking questions based on a given syllabus
- getting answers with source citations

---

### 6. Source-grounded Answers with Citations
When using uploaded documents, the system displays the source content it used to answer the question.

This gives the student confidence that the answer is based on the material they uploaded.

It also helps them:

- verify the answer
- review the original textbook or notes
- find the exact section related to the topic

Use case:

- academic revision
- checking understanding against class material
- trustworthy AI learning support

---

### 7. General AI mode vs My Documents mode
The app supports two answer modes:

- General AI: answer using the LLM's general knowledge
- My Documents: answer using uploaded study material

This lets students choose between:

- quick conceptual explanation using AI knowledge
- document-backed answers using their own notes and PDFs

Use case:

- general curiosity
- material-based learning and revision

---

### 8. Dashboard and Navigation
The dashboard is the central workspace where the student can:

- start a learning session
- choose a topic
- open Learn mode
- open Practice mode
- open Interview mode
- review project architecture

This makes the app easy to explore and gives a structured path for student learning.

---

## Learning flow in the app

A typical student workflow could be:

1. Upload lecture notes or a PDF
2. Open the dashboard
3. Choose a topic such as Java, SQL, DSA, OS, or AI/ML
4. Ask a concept question in Learn mode
5. Practice with generated question sets
6. Simulate an interview
7. Review the answer with extracted source material from uploaded notes

This workflow mirrors how a human mentor would guide a student through learning.

---

## Technology stack

### Frontend

- React
- Vite
- JavaScript / JSX
- Tailwind CSS

### Backend

- Python
- FastAPI
- Uvicorn
- Groq API for LLM responses

### RAG / AI pipeline

- PyMuPDF for PDF text extraction
- chunking logic for document segmentation
- Sentence Transformers for embeddings
- FAISS for vector search
- Groq LLM for answer generation

---

## Project structure

```text
Ai_Mentor/
├── backend/
│   ├── app/
│   │   ├── config.py
│   │   ├── main.py
│   │   ├── llm/
│   │   ├── models/
│   │   ├── rag/
│   │   └── routes/
│   ├── .env.example
│   ├── requirements.txt
│   └── .venv/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── README.md
└── .gitignore
```

---

## How to run the project

### 1. Backend setup

Open a terminal in the backend folder:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Then create your environment file:

```powershell
copy .env.example .env
```

Update `.env` with your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
CORS_ORIGINS=http://localhost:5173
```

Start the backend:

```powershell
uvicorn app.main:app --reload --port 8000
```

The backend should run at:

```text
http://localhost:8000
```

---

### 2. Frontend setup

Open a different terminal in the frontend folder:

```powershell
cd frontend
npm install
npm run dev
```

The frontend usually opens at:

```text
http://localhost:5173
```

---

## Example use cases

### Student learning new concepts
A student can ask:

- "Explain binary search tree with an example"
- "What is the difference between breadth-first and depth-first search?"

The mentor responds with a clear explanation and practical examples.

### Revisions from lecture notes
A student uploads a class PDF and asks:

- "Summarize chapter 3 on sorting algorithms"
- "Which algorithm is best for large datasets?"

The AI answers using the uploaded course material.

### Interview practice
A student chooses Interview mode and asks the AI to simulate questions around:

- Java
- DSA
- SQL
- OS
- Computer Networks
- AI/ML

The AI asks real interview-style questions and gives feedback.

### Practice for exams
The student can generate a question set before a test:

- 5 practice MCQs
- mixed difficulty
- insights into weak spots

---

## Best way to use this app as a student

To get the most value from the app:

1. Upload your own notes or PDFs.
2. Ask questions in Learn mode.
3. Review the explanations and examples.
4. Use Practice mode to test retention.
5. Use Interview mode to sharpen communication and confidence.
6. Use Explain Like mode to simplify complex concepts.
7. Check source-grounded answers from uploaded material to verify accuracy.

---

## Important project limitations

This project is currently a student-focused prototype with a few practical constraints:

- uploaded documents are kept in memory, not in a database
- restarting the backend may clear the document index
- it is mainly for local development and learning use
- it depends on a valid Groq API key
- there is no user authentication or multi-user system yet

These are intentional for an early educational prototype.

---

## What makes this app useful for AI student mentoring

The app is useful because it does more than just answer random questions.

It behaves like a learning coach by:

- explaining topics patiently
- adapting tone and depth to the student
- generating practice material
- simulating technical interviews
- grounding responses in student documents
- giving source evidence for answers

This is ideal for students who want a guided, AI-based learning experience rather than a generic chatbot.

---

## Summary

AI Learning Mentor is a student mentoring application built around AI-powered learning.

It helps users:

- learn concepts clearly
- practice with quizzes
- prepare for interviews
- study using their own uploaded study notes
- get grounded and source-based answers

It is designed to act like a supportive technical mentor for students.

---

## License

This project is intended for educational and learning use.

If you are using it in a classroom, mentoring environment, or personal study setup, it can be a strong foundation for AI-assisted student learning.
