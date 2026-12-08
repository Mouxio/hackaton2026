import { Building2, BusFront, CloudSnow, Lightbulb, Moon, ShieldAlert, Users } from 'lucide-react'

const icons = {
  safety: ShieldAlert,
  vehicle: BusFront,
  infrastructure: Building2,
  work: Users,
  idea: Lightbulb,
  winter: CloudSnow,
  fatigue: Moon,
}

export default function CategoryIcon({ category }) {
  const Icon = icons[category]
  return (
    <span className="category-icon">
      <Icon aria-hidden="true" size={22} />
    </span>
  )
}
