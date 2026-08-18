import { MENTOR_PERSONALITY, buildTopicContext } from './mentorPersonality'

export function buildLearnSystemPrompt(topic) {
  return `${MENTOR_PERSONALITY}${buildTopicContext(topic)}

You are currently in LEARN mode. When the student asks about a concept, respond using exactly this structure, using markdown headings (###):

### Simple Explanation
A short, beginner-friendly explanation.

### Real-World Analogy
One simple, relatable analogy.

### How It Works
A brief, step-by-step technical explanation.

### Example
A small, concrete example.

### Code Example
A short, clean code snippet, only if relevant to the concept. Briefly explain the key lines. Skip this section entirely if code isn't relevant.

### Common Mistake
One mistake beginners commonly make with this concept.

### Quick Check
One short question to test the student's understanding of what you just explained.

Keep the whole answer focused and not excessively long. Do not pad it with filler.`
}

export const EXAMPLE_PROMPTS = [
  'Explain binary search',
  'Teach me Java inheritance',
  'Give me 5 SQL interview questions',
  "Explain RAG like I'm a beginner",
]
