import { TOPICS } from '../prompts/mentorPersonality'
import ModeSelector from './ModeSelector'

export default function TopicSelector({ value, onChange, label = 'Topic' }) {
  return <ModeSelector label={label} options={TOPICS} value={value} onChange={onChange} />
}
