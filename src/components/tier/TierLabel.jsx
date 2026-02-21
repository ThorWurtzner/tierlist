import { useState, useRef, useEffect } from 'react'

const TIER_CLASS_MAP = {
  S: 'tier-label-s',
  A: 'tier-label-a',
  B: 'tier-label-b',
  C: 'tier-label-c',
  D: 'tier-label-d',
  F: 'tier-label-f',
}

export default function TierLabel({ tierKey, label, onRename }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(label)
  const inputRef = useRef(null)

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.select()
    }
  }, [editing])

  function startEdit() {
    setDraft(label)
    setEditing(true)
  }

  function commit() {
    const trimmed = draft.trim()
    if (trimmed) onRename(trimmed)
    setEditing(false)
  }

  function handleKey(e) {
    if (e.key === 'Enter') commit()
    if (e.key === 'Escape') setEditing(false)
  }

  const colorClass = TIER_CLASS_MAP[tierKey] || 'tier-label-f'

  return (
    <div
      className={`tier-label-cell ${colorClass} ${editing ? 'editing' : ''}`}
      onDoubleClick={startEdit}
      title="Double-click to rename"
    >
      {editing ? (
        <input
          ref={inputRef}
          className="tier-label-input"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKey}
          maxLength={6}
        />
      ) : (
        <>
          {label}
          <span className="tier-label-hint">dbl-click</span>
        </>
      )}
    </div>
  )
}
