import { ClipboardList, House, SquarePlus, ShieldCheck } from 'lucide-react'

const tabs = [
  { id: 'home', label: 'Accueil', icon: House },
  { id: 'prevention', label: 'Prévention', icon: ShieldCheck },
  { id: 'report', label: 'Signaler', icon: SquarePlus },
  { id: 'tracking', label: 'Suivi', icon: ClipboardList },
]

export default function BottomNav({ currentPage, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      <div className="bottom-nav__inner">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button type="button" key={id} aria-current={currentPage === id ? 'page' : undefined}
            onClick={() => onNavigate(id)}>
            <Icon aria-hidden="true" size={22} />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
