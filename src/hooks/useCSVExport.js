export function useCSVExport() {
  function exportCSV({ categoryState, allCategoryItems, TIER_KEYS, activeCategory }) {
    const hasRaces = activeCategory === 'races'
    const hasGender = hasRaces && allCategoryItems.some(i => i.gender)

    // Build header row
    const headers = ['Tier', 'Name', 'Expansion']
    if (hasRaces) headers.push('Faction')
    if (hasGender) headers.push('Gender')

    const rows = [headers]

    // Ranked items — iterate tiers in order
    for (const tierKey of TIER_KEYS) {
      const label = categoryState.tierLabels?.[tierKey] ?? tierKey
      const ids = categoryState.tiers[tierKey] || []

      for (const id of ids) {
        const item = allCategoryItems.find(i => i.id === id)
        if (!item) continue
        const row = [label, item.name, item.expansion]
        if (hasRaces) row.push(item.faction ?? '')
        if (hasGender) row.push(item.gender ?? '')
        rows.push(row)
      }
    }

    // Unranked items
    for (const id of categoryState.pool) {
      const item = allCategoryItems.find(i => i.id === id)
      if (!item) continue
      const row = ['Unranked', item.name, item.expansion]
      if (hasRaces) row.push(item.faction ?? '')
      if (hasGender) row.push(item.gender ?? '')
      rows.push(row)
    }

    // Serialize — wrap every cell in quotes, escape internal quotes
    const csv = rows
      .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\r\n')

    // UTF-8 BOM so Excel opens it correctly
    const bom = '\uFEFF'
    const blob = new Blob([bom + csv], { type: 'text/csv;charset=utf-8;' })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    const date = new Date().toISOString().slice(0, 10)
    link.href = url
    link.download = `wow-tierlist-${activeCategory}-${date}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return { exportCSV }
}
