import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { DUNGEONS } from '../data/dungeons'
import { ZONES } from '../data/zones'
import { RACES } from '../data/races'
import { EXPANSION_ORDER } from '../data/expansions'

const TIER_KEYS = ['S', 'A', 'B', 'C', 'D', 'F']

function makeDefaultTiers() {
  return Object.fromEntries(TIER_KEYS.map(t => [t, []]))
}

function makeDefaultLabels() {
  return Object.fromEntries(TIER_KEYS.map(t => [t, t]))
}

function sortedIds(items) {
  return [...items]
    .sort((a, b) => {
      const expA = EXPANSION_ORDER.indexOf(a.expansion)
      const expB = EXPANSION_ORDER.indexOf(b.expansion)
      if (expA !== expB) return expA - expB
      return a.name.localeCompare(b.name)
    })
    .map(i => i.id)
}

function makeCategoryDefault(items) {
  return {
    tiers: makeDefaultTiers(),
    pool: sortedIds(items),
    tierLabels: makeDefaultLabels(),
  }
}

function reconcileCategoryState(rawCategoryState, items) {
  const base = makeCategoryDefault(items)
  const cs = rawCategoryState || {}
  const validIds = new Set(items.map(i => i.id))
  const seen = new Set()

  function sanitize(ids = []) {
    const next = []
    for (const id of ids) {
      if (!validIds.has(id) || seen.has(id)) continue
      seen.add(id)
      next.push(id)
    }
    return next
  }

  const tiers = Object.fromEntries(
    TIER_KEYS.map(tier => [tier, sanitize(cs.tiers?.[tier] || [])])
  )

  let pool = sanitize(cs.pool || [])
  const missing = sortedIds(items).filter(id => !seen.has(id))
  pool = [...pool, ...missing]

  return {
    tiers,
    pool,
    tierLabels: { ...base.tierLabels, ...(cs.tierLabels || {}) },
  }
}

const DEFAULT_STATE = {
  activeCategory: 'dungeons',
  activeExpansions: ['all'],
  dungeons: makeCategoryDefault(DUNGEONS),
  zones: makeCategoryDefault(ZONES),
  races: makeCategoryDefault(RACES),
}

const CATEGORY_DATA = {
  dungeons: DUNGEONS,
  zones: ZONES,
  races: RACES,
}

export function useTierState() {
  const [state, setState] = useLocalStorage('wow-tier-list-v1', DEFAULT_STATE)

  // Ensure migrated state has all required keys
  const safeState = {
    ...DEFAULT_STATE,
    ...state,
    dungeons: reconcileCategoryState(state.dungeons, DUNGEONS),
    zones: reconcileCategoryState(state.zones, ZONES),
    races: reconcileCategoryState(state.races, RACES),
    activeExpansions: state.activeExpansions || ['all'],
  }

  const { activeCategory, activeExpansions } = safeState
  const categoryState = safeState[activeCategory]

  // ── Derived: visible item IDs (filtered by expansion) ──────────────────
  const allCategoryItems = CATEGORY_DATA[activeCategory]
  const isAllActive = activeExpansions.includes('all')

  function isVisible(id) {
    if (isAllActive) return true
    const item = allCategoryItems.find(i => i.id === id)
    return item ? activeExpansions.includes(item.expansion) : false
  }

  // ── Mutations ───────────────────────────────────────────────────────────

  const setCategory = useCallback((cat) => {
    setState(s => ({ ...s, activeCategory: cat }))
  }, [setState])

  const toggleExpansion = useCallback((expId) => {
    setState(s => {
      const cur = s.activeExpansions || ['all']
      if (expId === 'all') return { ...s, activeExpansions: ['all'] }
      const without = cur.filter(e => e !== 'all')
      if (without.includes(expId)) {
        const next = without.filter(e => e !== expId)
        return { ...s, activeExpansions: next.length ? next : ['all'] }
      }
      return { ...s, activeExpansions: [...without, expId] }
    })
  }, [setState])

  const updateCategoryState = useCallback((cat, updater) => {
    setState(s => ({
      ...s,
      [cat]: updater(s[cat] || makeCategoryDefault(CATEGORY_DATA[cat]))
    }))
  }, [setState])

  // Move item between containers (tier rows or pool)
  const moveItem = useCallback((itemId, fromContainer, toContainer, toIndex) => {
    updateCategoryState(activeCategory, (cs) => {
      const newTiers = { ...cs.tiers }
      let newPool = [...cs.pool]

      // Remove from source
      if (fromContainer === 'pool') {
        newPool = newPool.filter(id => id !== itemId)
      } else {
        newTiers[fromContainer] = newTiers[fromContainer].filter(id => id !== itemId)
      }

      // Insert at destination
      if (toContainer === 'pool') {
        newPool = [
          ...newPool.slice(0, toIndex),
          itemId,
          ...newPool.slice(toIndex),
        ]
      } else {
        const tier = newTiers[toContainer] || []
        newTiers[toContainer] = [
          ...tier.slice(0, toIndex),
          itemId,
          ...tier.slice(toIndex),
        ]
      }

      return { ...cs, tiers: newTiers, pool: newPool }
    })
  }, [activeCategory, updateCategoryState])

  const reorderInContainer = useCallback((container, oldIndex, newIndex) => {
    updateCategoryState(activeCategory, (cs) => {
      const arr = container === 'pool' ? [...cs.pool] : [...(cs.tiers[container] || [])]
      const [item] = arr.splice(oldIndex, 1)
      arr.splice(newIndex, 0, item)
      if (container === 'pool') return { ...cs, pool: arr }
      return { ...cs, tiers: { ...cs.tiers, [container]: arr } }
    })
  }, [activeCategory, updateCategoryState])

  const setTierLabel = useCallback((tier, label) => {
    updateCategoryState(activeCategory, (cs) => ({
      ...cs,
      tierLabels: { ...cs.tierLabels, [tier]: label }
    }))
  }, [activeCategory, updateCategoryState])

  const resetCategory = useCallback(() => {
    setState(s => ({
      ...s,
      [activeCategory]: makeCategoryDefault(CATEGORY_DATA[activeCategory])
    }))
  }, [activeCategory, setState])

  return {
    activeCategory,
    activeExpansions,
    categoryState,
    allCategoryItems,
    isVisible,
    isAllActive,
    setCategory,
    toggleExpansion,
    moveItem,
    reorderInContainer,
    setTierLabel,
    resetCategory,
    TIER_KEYS,
  }
}
