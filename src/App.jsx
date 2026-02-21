import './App.css'
import { useTierState } from './hooks/useTierState'
import { useScreenshot } from './hooks/useScreenshot'
import { useCSVExport } from './hooks/useCSVExport'
import Header from './components/layout/Header'
import ExpansionFilter from './components/filters/ExpansionFilter'
import TierBoard from './components/tier/TierBoard'

export default function App() {
  const {
    activeCategory,
    activeExpansions,
    categoryState,
    allCategoryItems,
    isVisible,
    setCategory,
    toggleExpansion,
    moveItem,
    reorderInContainer,
    setTierLabel,
    resetCategory,
    TIER_KEYS,
  } = useTierState()

  const { takeScreenshot } = useScreenshot()
  const { exportCSV } = useCSVExport()

  // Available expansions for the current category
  const availableExpansions = [...new Set(allCategoryItems.map(i => i.expansion))]

  return (
    <div className="app">
      <Header
        activeCategory={activeCategory}
        onCategoryChange={setCategory}
        onScreenshot={() => takeScreenshot('tier-board-wrap')}
        onExportCSV={() => exportCSV({ categoryState, allCategoryItems, TIER_KEYS, activeCategory })}
        onReset={resetCategory}
      />

      <ExpansionFilter
        activeExpansions={activeExpansions}
        onToggle={toggleExpansion}
        availableExpansions={availableExpansions}
      />

      <div id="tier-board-wrap" className="tier-board-wrap">
        <TierBoard
          TIER_KEYS={TIER_KEYS}
          categoryState={categoryState}
          allCategoryItems={allCategoryItems}
          isVisible={isVisible}
          moveItem={moveItem}
          reorderInContainer={reorderInContainer}
          setTierLabel={setTierLabel}
        />
      </div>
    </div>
  )
}
