import { useDroppable } from '@dnd-kit/core'
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import DraggableItem from './DraggableItem'

export default function ItemPool({ items, allItems, isVisible }) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'pool',
    data: { container: 'pool' },
  })

  const visibleItems = items.filter(id => isVisible(id))
  const visibleItemObjects = visibleItems
    .map(id => allItems.find(i => i.id === id))
    .filter(Boolean)

  const hiddenCount = items.length - visibleItems.length

  return (
    <div className="item-pool-section">
      <div className="item-pool-header">
        <span className="item-pool-title">Unranked</span>
        <span className="item-pool-count">
          {visibleItems.length} item{visibleItems.length !== 1 ? 's' : ''}
          {hiddenCount > 0 && ` (${hiddenCount} hidden by filter)`}
        </span>
      </div>

      <SortableContext
        id="pool"
        items={visibleItems}
        strategy={rectSortingStrategy}
      >
        <div ref={setNodeRef} className={`item-pool${isOver ? ' drag-over' : ''}`}>
          {visibleItemObjects.length === 0 ? (
            <div className="item-pool-empty">
              {items.length === 0
                ? 'All items ranked!'
                : 'No items match current filter'}
            </div>
          ) : (
            visibleItemObjects.map(item => (
              <DraggableItem key={item.id} item={item} />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  )
}
