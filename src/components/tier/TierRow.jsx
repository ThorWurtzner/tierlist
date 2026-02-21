import { useDroppable } from '@dnd-kit/core'
import { SortableContext, horizontalListSortingStrategy } from '@dnd-kit/sortable'
import TierLabel from './TierLabel'
import DraggableItem from '../items/DraggableItem'

export default function TierRow({ tierKey, label, items, allItems, isVisible, onRename }) {
  const { setNodeRef, isOver } = useDroppable({
    id: `tier-${tierKey}`,
    data: { container: tierKey },
  })

  const visibleItems = items.filter(id => isVisible(id))
  const visibleItemObjects = visibleItems
    .map(id => allItems.find(i => i.id === id))
    .filter(Boolean)

  return (
    // setNodeRef on the whole row — much larger hit target, works for empty tiers too
    <div ref={setNodeRef} className={`tier-row${isOver ? ' drag-over' : ''}`}>
      <TierLabel tierKey={tierKey} label={label} onRename={onRename} />

      <SortableContext
        id={`tier-${tierKey}`}
        items={visibleItems}
        strategy={horizontalListSortingStrategy}
      >
        <div className="tier-items">
          {visibleItemObjects.length === 0 && (
            <span className="tier-items-empty">Drop items here</span>
          )}
          {visibleItemObjects.map(item => (
            <DraggableItem key={item.id} item={item} />
          ))}
        </div>
      </SortableContext>
    </div>
  )
}
