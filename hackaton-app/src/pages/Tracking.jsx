import { CircleCheck } from 'lucide-react'
import ReportCard from '../components/ReportCard'
import './Tracking.css'

export default function Tracking({ reports, expandedId, confirmation, onToggleReport }) {
  return (
    <div className="page">
      <div className="page-heading">
        <h1 tabIndex={-1}>Mes remontées</h1>
        <p className="page-intro">Suivez les réponses apportées à vos signalements.</p>
      </div>
      {confirmation && (
        <p className="confirmation" role="status"><CircleCheck size={21} aria-hidden="true" /> Votre signalement a été enregistré.</p>
      )}
      <div className="report-list">
        {reports.map((report) => (
          <ReportCard key={report.id} report={report} expanded={report.id === expandedId}
            onSelect={() => onToggleReport(report.id)} />
        ))}
      </div>
    </div>
  )
}
