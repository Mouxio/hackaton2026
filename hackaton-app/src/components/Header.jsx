import { useState } from 'react'
import { Bell } from 'lucide-react'
import logo from '../assets/logos/Transdev_lehavre_red RVB HD.png'
import './Shell.css'

export default function Header({ notifications, onOpenReport }) {
  const [isOpen, setIsOpen] = useState(false)
  const [hasUnread, setHasUnread] = useState(notifications.length > 0)

  function toggleNotifications() {
    setIsOpen(!isOpen)
    setHasUnread(false)
  }

  return (
    <header className="app-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false)
        event.currentTarget.querySelector('button').focus()
      }
    }}>
      <div className="app-header__inner">
        <img className="brand-logo" src={logo} alt="Transdev Le Havre" />
        <button className="notification-button" type="button" aria-label="Notifications"
          aria-expanded={isOpen} aria-controls="notifications" onClick={toggleNotifications}>
          <Bell size={22} aria-hidden="true" />
          {hasUnread && <span className="notification-dot" aria-hidden="true" />}
        </button>
        <section className="notification-panel" id="notifications" hidden={!isOpen} aria-label="Notifications">
          <h2>Notifications</h2>
          {notifications.map(({ id, message }) => (
            <button type="button" key={id} onClick={() => {
              setIsOpen(false)
              onOpenReport(id)
            }}>{message}</button>
          ))}
        </section>
      </div>
    </header>
  )
}
