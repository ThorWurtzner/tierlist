import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import ItemCard from './ItemCard'

export default function DraggableItem({ item }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: item.id,
    data: { item },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <ItemCard
      item={item}
      isDragging={isDragging}
      style={style}
      listeners={listeners}
      attributes={attributes}
      setNodeRef={setNodeRef}
    />
  )
}
