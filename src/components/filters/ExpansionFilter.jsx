import { EXPANSIONS, EXPANSION_ORDER } from '../../data/expansions'

export default function ExpansionFilter({ activeExpansions, onToggle, availableExpansions }) {
  const isAllActive = activeExpansions.includes('all')

  const orderedExpansions = EXPANSION_ORDER
    .map(id => EXPANSIONS[id])
    .filter(exp => availableExpansions.includes(exp.id))

  return (
    <div className="expansion-filter">
      <span className="filter-label">Filter</span>

      <button
        className={`chip chip-all${isAllActive ? ' active' : ''}`}
        onClick={() => onToggle('all')}
      >
        All
      </button>

      {orderedExpansions.map(exp => {
        const active = !isAllActive && activeExpansions.includes(exp.id)
        return (
          <button
            key={exp.id}
            className="chip"
            style={{
              borderColor: active ? exp.color : `${exp.color}55`,
              color: active ? '#0D0D14' : exp.color,
              background: active ? exp.color : 'transparent',
            }}
            onClick={() => onToggle(exp.id)}
          >
            {exp.shortName}
          </button>
        )
      })}
    </div>
  )
}
