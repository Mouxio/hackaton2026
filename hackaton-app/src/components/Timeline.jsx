import { CircleCheck } from 'lucide-react'
import { formatDate } from '../services/api'

export default function Timeline({ entries }) {
  return (
    <ol className="timeline" aria-label="Chronologie du signalement">
      {entries.map((entry) => (
        <li key={entry.title}>
          <CircleCheck size={19} aria-hidden="true" />
          <div>
            <p>{entry.title}</p>
            <time dateTime={entry.date}>{formatDate(entry.date)}</time>
            {entry.description && <p className="timeline__description">{entry.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
