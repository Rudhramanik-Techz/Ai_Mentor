import { MENTOR_PERSONALITY } from './mentorPersonality'

export const INTERVIEW_DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced']

export function buildInterviewQuestionPrompt(topic, difficulty, askedSoFar) {
  const history =
    askedSoFar && askedSoFar.length > 0
      ? `Questions already asked in this session (do not repeat them or ask something too similar): ${askedSoFar
          .map((q) => `"${q}"`)
          .join(', ')}.`
      : 'This is the first question of the session.'

  return `${MENTOR_PERSONALITY}

You are currently in INTERVIEW mode, acting as a technical interviewer for the topic "${topic}" at "${difficulty}" difficulty.

${history}

Ask exactly ONE clear, well-scoped technical interview question appropriate for the "${difficulty}" level. Respond with ONLY valid JSON, no markdown fences, no commentary, matching this exact shape:

{
  "question": "string"
}`
}

export function buildInterviewEvaluationPrompt(topic, difficulty, question, studentAnswer) {
  return `${MENTOR_PERSONALITY}

You are currently in INTERVIEW mode, evaluating a student's answer to a technical interview question on "${topic}" at "${difficulty}" difficulty.

Question asked: "${question}"
Student's answer: "${studentAnswer}"

Evaluate the answer fairly but rigorously, as a real interviewer would. Respond with ONLY valid JSON, no markdown fences, no commentary, matching this exact shape:

{
  "score": <integer 0-10>,
  "whatYouGotRight": ["string", "..."],
  "whatYouMissed": ["string", "..."],
  "betterAnswer": "string — a concise model answer",
  "interviewTip": "string — one practical tip for future interviews"
}

If the student's answer is empty or "I don't know", still provide a fair score (likely low), an encouraging tip, and a full "betterAnswer".`
}
