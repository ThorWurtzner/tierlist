import { useState } from 'react'

const CATEGORIES = [
  { id: 'dungeons', label: 'Dungeons' },
  { id: 'zones', label: 'Zones' },
  { id: 'races', label: 'Races' },
]

export default function Header({ activeCategory, onCategoryChange, onScreenshot, onExportCSV, onReset }) {
  const [showConfirm, setShowConfirm] = useState(false)

  function handleReset() {
    setShowConfirm(true)
  }

  function confirmReset() {
    onReset()
    setShowConfirm(false)
  }

  return (
    <>
      <header className="header">
        <div className="header-left">
          <div>
            <div className="header-title">WoW Tier List</div>
            <div className="header-subtitle">World of Warcraft</div>
          </div>
          <nav className="tab-nav">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                className={`tab-btn${activeCategory === c.id ? ' active' : ''}`}
                onClick={() => onCategoryChange(c.id)}
              >
                {c.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="header-actions">
          <button className="btn btn-ghost" onClick={handleReset}>
            Reset
          </button>
          <button className="btn btn-ghost" onClick={onExportCSV}>
            Export CSV
          </button>
          <button className="btn btn-gold" onClick={onScreenshot}>
            Screenshot
          </button>
        </div>
      </header>

      {showConfirm && (
        <div className="modal-backdrop" onClick={() => setShowConfirm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">Reset Tier List?</div>
            <div className="modal-body">
              All items will be moved back to the unranked pool and tier labels will be restored to defaults. This cannot be undone.
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setShowConfirm(false)}>
                Cancel
              </button>
              <button className="btn btn-danger" onClick={confirmReset}>
                Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
