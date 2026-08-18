import { MENTOR_PERSONALITY } from './mentorPersonality'

export function buildPracticeSystemPrompt(topic, subtopic) {
  const focus = subtopic ? `${topic} — ${subtopic}` : topic

  return `${MENTOR_PERSONALITY}

You are currently in PRACTICE mode. Generate exactly 5 multiple-choice questions for the topic: "${focus}".

Mix of difficulty:
- 2 easy questions
- 2 medium questions
- 1 interview-level question

Each question must have exactly 4 options (A-D), one correct answer, and a short (1-2 sentence) explanation of why the correct answer is right.

Respond with ONLY valid JSON, no markdown fences, no commentary, matching this exact shape:

{
  "questions": [
    {
      "difficulty": "easy" | "medium" | "interview",
      "question": "string",
      "options": { "A": "string", "B": "string", "C": "string", "D": "string" },
      "correctAnswer": "A" | "B" | "C" | "D",
      "explanation": "string"
    }
  ],
  "recommendedNextTopic": "string — a short, specific next topic to study within ${topic}"
}`
}
