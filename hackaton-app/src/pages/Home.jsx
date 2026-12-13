import { ArrowRight, MessageSquarePlus, ShieldCheck } from 'lucide-react'
import ReportCard from '../components/ReportCard'
import './Home.css'

export default function Home({ driver, reports, tip, onNavigate, onOpenReport }) {
  const latestReport = reports[0]

  return (
    <div className="page home">
      <section className="home__welcome" aria-labelledby="welcome">
        <p className="eyebrow">{driver.welcomeDate}</p>
        <h1 id="welcome" tabIndex={-1}>Bonjour, {driver.firstName}.</h1>
        <p className="page-intro">Ensemble, améliorons notre quotidien.</p>
      </section>

      <button className="report-hero" type="button" onClick={() => onNavigate('report')}>
        <span className="report-hero__content">
          <MessageSquarePlus size={27} aria-hidden="true" />
          <strong>Une difficulté sur le terrain&nbsp;?</strong>
          <span>Faites-nous en part.</span>
        </span>
        <ArrowRight size={27} aria-hidden="true" />
      </button>

      <section className="home__section" aria-labelledby="recent-reports">
        <div className="section-heading">
          <h2 id="recent-reports">Vos remontées</h2>
          <button type="button" className="text-button" onClick={() => onNavigate('tracking')}>Tout voir</button>
        </div>
        <ReportCard report={latestReport} compact onSelect={() => onOpenReport(latestReport.id)} />
      </section>

      <section className="safety-tip" aria-labelledby="safety-tip-title">
        <p className="eyebrow"><ShieldCheck size={22} aria-hidden="true" /> Le réflexe sécu</p>
        <h2 id="safety-tip-title">Vigilance&nbsp;: {tip.title.toLowerCase()}</h2>
        <button type="button" className="text-button" onClick={() => onNavigate('prevention')}>
          Consulter les conseils <ArrowRight size={15} aria-hidden="true" />
        </button>
      </section>
    </div>
  )
}
