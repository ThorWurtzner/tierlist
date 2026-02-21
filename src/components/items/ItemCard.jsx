import { useEffect, useRef, useState } from 'react'
import { EXPANSIONS } from '../../data/expansions'
import { getBestIconUrl, getExpansionIconUrl } from '../../data/icons'

export default function ItemCard({ item, isDragging, isOverlay, style, listeners, attributes, setNodeRef }) {
  const expansion = EXPANSIONS[item.expansion] || { color: '#555', shortName: '?', name: 'Unknown' }
  const preferredIcon = getBestIconUrl(item.id, item.expansion)
  const fallbackIcon = getExpansionIconUrl(item.expansion)

  const [tooltip, setTooltip]         = useState(null)  // { x, y } when visible
  const [iconSrc, setIconSrc]         = useState(preferredIcon)
  const tooltipRef                    = useRef(null)
  const wowheadUrl                    = getWowheadUrl(item)

  useEffect(() => {
    setIconSrc(preferredIcon)
  }, [preferredIcon])

  function getWowheadUrl(item) {
    if (item?.wowhead) return `https://www.wowhead.com/${item.wowhead}`
    if (!item?.faction) return `https://www.wowhead.com/search?q=${encodeURIComponent(item.name)}`
    return null
  }

  function handleIconError() {
    if (iconSrc && iconSrc !== fallbackIcon && fallbackIcon) {
      setIconSrc(fallbackIcon)
      return
    }
    setIconSrc(null)
  }

  function handleMouseEnter(e) {
    if (isDragging || isOverlay) return
    const rect = e.currentTarget.getBoundingClientRect()
    setTooltip({
      x: rect.left + rect.width / 2,
      y: rect.top,
    })
  }

  function handleMouseLeave(e) {
    if (tooltipRef.current?.contains(e.relatedTarget)) return
    setTooltip(null)
  }

  function handleTooltipLeave(e) {
    if (e.currentTarget.contains(e.relatedTarget)) return
    setTooltip(null)
  }

  const classes = [
    'item-card',
    isDragging ? 'dragging'    : '',
    isOverlay  ? 'drag-overlay': '',
  ].filter(Boolean).join(' ')

  return (
    <>
      <div
        ref={setNodeRef}
        className={classes}
        style={style}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...listeners}
        {...attributes}
      >
        <div className="item-stripe" style={{ background: expansion.color }} />
        <div className="item-icon-wrap">
          {iconSrc ? (
            <img
              className="item-icon"
              src={iconSrc}
              alt=""
              loading="lazy"
              decoding="async"
              draggable={false}
              onError={handleIconError}
            />
          ) : (
            <div className="item-icon item-icon-placeholder" aria-hidden="true" />
          )}
        </div>

        <div className="item-content">
          <div className="item-name-row">
            {item.faction && (
              <span className={`item-faction faction-${item.faction}`} title={item.faction} />
            )}
            <span className="item-name" title={item.name}>{item.name}</span>
          </div>
          <span
            className="item-badge"
            style={{
              background: `${expansion.color}33`,
              color: expansion.color,
              border: `1px solid ${expansion.color}55`,
            }}
          >
            {expansion.shortName}
          </span>
        </div>
      </div>

      {tooltip && (
        <div
          ref={tooltipRef}
          className="item-tooltip"
          style={{ left: tooltip.x, top: tooltip.y }}
          onMouseLeave={handleTooltipLeave}
        >
          <div className="item-tooltip-top">
            {iconSrc && (
              <img
                className="item-tooltip-icon"
                src={iconSrc}
                alt=""
                onError={handleIconError}
              />
            )}
            <div className="item-tooltip-name">{item.name}</div>
          </div>
          <div className="item-tooltip-expansion" style={{ color: expansion.color }}>
            {expansion.name}
          </div>
          {item.faction && (
            <div className={`item-tooltip-faction faction-text-${item.faction}`}>
              {item.faction.charAt(0).toUpperCase() + item.faction.slice(1)}
            </div>
          )}
          {wowheadUrl && (
            <a
              className="item-tooltip-link"
              href={wowheadUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Wowhead
            </a>
          )}
        </div>
      )}
    </>
  )
}
