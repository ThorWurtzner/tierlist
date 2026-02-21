import { useCallback } from 'react'

export function useScreenshot() {
  const takeScreenshot = useCallback(async (elementId = 'tier-board') => {
    const el = document.getElementById(elementId)
    if (!el) return

    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(el, {
        backgroundColor: '#0D0D14',
        scale: 2,
        useCORS: true,
        allowTaint: false,
        logging: false,
      })
      const link = document.createElement('a')
      link.download = `wow-tier-list-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (err) {
      console.error('Screenshot failed:', err)
    }
  }, [])

  return { takeScreenshot }
}
