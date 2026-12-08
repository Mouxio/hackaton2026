import { useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import CategoryIcon from '../components/CategoryIcon'
import './Report.css'

export default function Report({ categories, onSubmit }) {
  const [category, setCategory] = useState(null)
  const [error, setError] = useState('')

  function submitReport(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const title = fields.get('title').trim()
    const description = fields.get('description').trim()

    if (!title || !description) {
      setError('Renseignez un titre et une description.')
      return
    }

    onSubmit({ category, title, description })
  }

  return (
    <div className="page">
      <div className="page-heading">
        <h1 tabIndex={-1}>Faire une remontée</h1>
        <p className="page-intro">Quel problème rencontrez-vous ?</p>
      </div>

      {category ? (
        <form className="report-form" onSubmit={submitReport}>
          <button type="button" className="text-button" onClick={() => {
            setCategory(null)
            setError('')
          }}><ArrowLeft size={17} aria-hidden="true" /> Changer de catégorie</button>
          <div className="report-form__category">
            <CategoryIcon category={category.id} />
            <h2>{category.label}</h2>
          </div>
          <label htmlFor="report-title">Titre</label>
          <input id="report-title" name="title" placeholder="Ex. Éclairage au dépôt" maxLength={100} required />
          <label htmlFor="report-description">Description</label>
          <textarea id="report-description" name="description" rows={5}
            placeholder="Décrivez la situation et indiquez le lieu si possible." maxLength={1000} required />
          <p className="field-note">Signalement de démonstration, visible dans l’onglet Suivi.</p>
          {error && <p role="alert" className="form-error">{error}</p>}
          <button type="submit" className="button button--primary">
            Envoyer le signalement <ArrowRight size={18} aria-hidden="true" />
          </button>
        </form>
      ) : (
        <section aria-label="Choisir une catégorie">
          <ul className="category-list">
            {categories.map((item) => (
              <li key={item.id}>
                <button type="button" className="category-option" onClick={() => {
                  setCategory(item)
                  requestAnimationFrame(() => document.getElementById('report-title')?.focus())
                }}>
                  <CategoryIcon category={item.id} />
                  <span>{item.label}</span>
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
          <p className="field-note">Choisissez une catégorie pour simuler un signalement.</p>
        </section>
      )}
    </div>
  )
}
