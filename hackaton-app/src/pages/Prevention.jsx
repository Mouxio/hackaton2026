import { ChevronRight } from 'lucide-react'
import CategoryIcon from '../components/CategoryIcon'
import './Prevention.css'

export default function Prevention({ tips }) {
  return (
    <div className="page">
      <div className="page-heading">
        <h1 tabIndex={-1}>Prévention</h1>
        <p className="page-intro">Les bons réflexes du quotidien.</p>
      </div>
      <ul className="tip-list">
        {tips.map((tip) => (
          <li key={tip.id}>
            <details className="tip-card">
              <summary>
                <CategoryIcon category={tip.id} />
                <span><strong>{tip.title}</strong><small>{tip.category}</small></span>
                <ChevronRight className="tip-card__chevron" aria-hidden="true" size={16} />
              </summary>
              <p>{tip.description}</p>
            </details>
          </li>
        ))}
      </ul>
    </div>
  )
}
