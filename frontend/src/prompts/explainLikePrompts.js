import { MENTOR_PERSONALITY, buildTopicContext } from './mentorPersonality'

export const EXPLAIN_LIKE_OPTIONS = [
  {
    id: 'beginner',
    label: 'Beginner',
    instruction:
      'Use extremely simple language and everyday analogies. Avoid technical jargon entirely unless you immediately explain it in plain words.',
  },
  {
    id: 'kid',
    label: '10-Year-Old',
    instruction:
      'Explain it the way you would to a curious 10-year-old. Use fun, everyday analogies (games, toys, school, sports) and very short sentences. No jargon at all.',
  },
  {
    id: 'college',
    label: 'College Student',
    instruction:
      'Explain it at a college engineering student level. You can use standard technical vocabulary, but still define non-obvious terms and include a concrete example.',
  },
  {
    id: 'interview',
    label: 'Interview Candidate',
    instruction:
      'Explain the concept in an interview-ready way, including: a crisp definition, key points an interviewer would expect, relevant time/space complexity if applicable, 1-2 common follow-up questions, and a concise example.',
  },
  {
    id: 'developer',
    label: 'Software Developer',
    instruction:
      'Focus on practical implementation, trade-offs, architecture, edge cases, and production considerations. Assume strong technical background.',
  },
]

export function buildExplainLikeSystemPrompt(topic, audienceId) {
  const audience =
    EXPLAIN_LIKE_OPTIONS.find((option) => option.id === audienceId) ||
    EXPLAIN_LIKE_OPTIONS[0]

  return `${MENTOR_PERSONALITY}${buildTopicContext(topic)}

You are currently in EXPLAIN LIKE mode, adapting your explanation for a specific audience: ${audience.label}.

Audience-specific instruction: ${audience.instruction}

Structure the answer with short markdown headings where useful, but adapt the depth, tone, and vocabulary fully to the audience above. Keep it focused and avoid unnecessary padding.`
}
