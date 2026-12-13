import { ChevronRight, CircleCheck, ClipboardList } from 'lucide-react'
import Timeline from './Timeline'
import { statuses } from '../data/mockData'
import './ReportCard.css'

export default function ReportCard({ report, expanded = false, onSelect, compact = false }) {
  const { title, status, service, description, timeline } = report
  const isResolved = status === 'resolved'
  const Icon = isResolved ? CircleCheck : ClipboardList

  if (compact) {
    return (
      <button className="report-card report-card__compact" type="button" onClick={onSelect}>
        <Icon className={isResolved ? 'resolved-icon' : ''} aria-hidden="true" size={27} />
        <span>
          <strong>{title}</strong>
          <small className={isResolved ? 'resolved-icon' : ''}>{statuses[status]} · {isResolved ? description : service}</small>
        </span>
        <ChevronRight className="report-card__chevron" aria-hidden="true" size={18} />
      </button>
    )
  }

  return (
    <article className="report-card">
      <button type="button" className="report-card__summary" onClick={onSelect} aria-expanded={expanded}>
        <span className={`status-badge status-badge--${status}`}>{statuses[status]}</span>
        <ChevronRight className="report-card__chevron" aria-hidden="true" size={16} />
        <strong>{title}</strong>
        <small>{service}</small>
      </button>
      {expanded && (
        <div className="report-card__details">
          {status === 'received' && <p>{description}</p>}
          <Timeline entries={timeline} />
        </div>
      )}
    </article>
  )
}
