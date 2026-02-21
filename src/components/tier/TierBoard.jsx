import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
  pointerWithin,
  rectIntersection,
} from '@dnd-kit/core'
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import TierRow from './TierRow'
import ItemPool from '../items/ItemPool'
import ItemCard from '../items/ItemCard'

// Use pointer-within first (most reliable for multi-container), fall back to rect intersection
function collisionDetection(args) {
  const pointerCollisions = pointerWithin(args)
  if (pointerCollisions.length > 0) return pointerCollisions
  return rectIntersection(args)
}

export default function TierBoard({
  TIER_KEYS,
  categoryState,
  allCategoryItems,
  isVisible,
  moveItem,
  reorderInContainer,
  setTierLabel,
}) {
  const [activeItem, setActiveItem] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 4 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Given a droppable/item id, return which container it belongs to
  function findContainer(id) {
    if (!id) return null
    // Direct container IDs
    if (id === 'pool') return 'pool'
    for (const tier of TIER_KEYS) {
      if (id === `tier-${tier}`) return tier
    }
    // Item IDs — search state
    if (categoryState.pool.includes(id)) return 'pool'
    for (const tier of TIER_KEYS) {
      if ((categoryState.tiers[tier] || []).includes(id)) return tier
    }
    return null
  }

  function handleDragStart({ active }) {
    const item = allCategoryItems.find(i => i.id === active.id)
    setActiveItem(item || null)
  }

  function handleDragEnd({ active, over }) {
    setActiveItem(null)
    if (!over) return

    const activeId = active.id
    const overId = over.id

    const fromContainer = findContainer(activeId)
    if (!fromContainer) return

    // Resolve target container: first try the over element directly, then its data
    let toContainer = findContainer(overId)
    if (!toContainer && over.data?.current?.container) {
      toContainer = over.data.current.container
    }
    if (!toContainer) return

    if (fromContainer === toContainer) {
      // Reorder within the same container
      const containerItems = toContainer === 'pool'
        ? categoryState.pool
        : (categoryState.tiers[toContainer] || [])

      const oldIndex = containerItems.indexOf(activeId)
      const newIndex = containerItems.indexOf(overId)

      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        reorderInContainer(toContainer, oldIndex, newIndex)
      }
    } else {
      // Cross-container move — insert before the item we dropped over (or append)
      const destItems = toContainer === 'pool'
        ? categoryState.pool
        : (categoryState.tiers[toContainer] || [])

      const overIndex = destItems.indexOf(overId)
      const toIndex = overIndex === -1 ? destItems.length : overIndex

      moveItem(activeId, fromContainer, toContainer, toIndex)
    }
  }

  function handleDragCancel() {
    setActiveItem(null)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div id="tier-board" className="tier-board">
        {TIER_KEYS.map(tier => (
          <TierRow
            key={tier}
            tierKey={tier}
            label={categoryState.tierLabels?.[tier] ?? tier}
            items={categoryState.tiers[tier] || []}
            allItems={allCategoryItems}
            isVisible={isVisible}
            onRename={(label) => setTierLabel(tier, label)}
          />
        ))}
      </div>

      <ItemPool
        items={categoryState.pool}
        allItems={allCategoryItems}
        isVisible={isVisible}
      />

      <DragOverlay dropAnimation={{ duration: 150, easing: 'ease' }}>
        {activeItem ? (
          <div className="drag-overlay-container">
            <ItemCard item={activeItem} isOverlay />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}
