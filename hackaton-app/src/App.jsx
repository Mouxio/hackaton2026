import { useState } from 'react'
import Header from './components/Header'
import BottomNav from './components/BottomNav'
import Home from './pages/Home'
import Prevention from './pages/Prevention'
import Report from './pages/Report'
import Tracking from './pages/Tracking'
import { categories, driver, notifications, tips } from './data/mockData'
import { createReport, getReports } from './services/api'

export default function App() {
  const [page, setPage] = useState('home')
  const [reports, setReports] = useState(getReports)
  const [expandedId, setExpandedId] = useState(() => reports.find((report) => report.status === 'resolved')?.id)
  const [confirmation, setConfirmation] = useState(false)

  function navigate(nextPage) {
    if (nextPage === page) return
    setPage(nextPage)
    setConfirmation(false)
    requestAnimationFrame(() => {
      document.querySelector('main h1')?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    })
  }

  function openReport(id) {
    setExpandedId(id)
    navigate('tracking')
  }

  function submitReport(fields) {
    const report = createReport(fields)
    setReports((previous) => [report, ...previous])
    openReport(report.id)
    setConfirmation(true)
  }

  return (
    <>
      <Header notifications={notifications} onOpenReport={openReport} />
      <main>
        {page === 'home' && <Home driver={driver} reports={reports} tip={tips[0]}
          onNavigate={navigate} onOpenReport={openReport} />}
        {page === 'prevention' && <Prevention tips={tips} />}
        {page === 'report' && <Report categories={categories} onSubmit={submitReport} />}
        {page === 'tracking' && <Tracking reports={reports} expandedId={expandedId}
          confirmation={confirmation} onToggleReport={(id) => setExpandedId(expandedId === id ? null : id)} />}
      </main>
      <BottomNav currentPage={page} onNavigate={navigate} />
    </>
  )
}
