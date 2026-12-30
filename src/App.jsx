import { useEffect, useRef, useState } from 'react'
import DeckControls from './components/layout/DeckControls.jsx'
import { useDeck } from './hooks/useDeck.js'
import { useDraw } from './hooks/useDraw.js'
import { exportPdf } from './lib/exportPdf.js'
import ArticlesSlide from './slides/ArticlesSlide.jsx'
import BracketSlide from './slides/BracketSlide.jsx'
import ClosingSlide from './slides/ClosingSlide.jsx'
import CourtSlide from './slides/CourtSlide.jsx'
import CoverSlide from './slides/CoverSlide.jsx'
import DrawSlide from './slides/DrawSlide.jsx'
import FormatSlide from './slides/FormatSlide.jsx'
import InfoSlide from './slides/InfoSlide.jsx'
import RulesSlide from './slides/RulesSlide.jsx'
import SafetySlide from './slides/SafetySlide.jsx'
import SanctionSlide from './slides/SanctionSlide.jsx'
import TeamsSlide from './slides/TeamsSlide.jsx'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  const [still, setStill] = useState(reducedMotion)
  const stillRef = useRef(still)
  const deck = useDeck(still)
  const draw = useDraw(still)
  const [toast, setToast] = useState('')
  const [exporting, setExporting] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    stillRef.current = still
    document.body.classList.toggle('still', still)
  }, [still])

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      setProgress(h.scrollTop / (h.scrollHeight - h.clientHeight) || 0)
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!toast) return
    const id = setTimeout(() => setToast(''), 6000)
    return () => clearTimeout(id)
  }, [toast])

  const handleExport = async () => {
    setExporting(true)
    setToast('Menyiapkan PDF...')
    try {
      const name = await exportPdf(draw.result)
      setToast(draw.result ? `${name} dibuat, bagan terisi hasil undian.` : `${name} dibuat, bagan masih kosong karena belum ada hasil kocok.`)
    } catch (error) {
      setToast(`PDF gagal dibuat: ${error.message}`)
    } finally {
      setExporting(false)
    }
  }

  const isStill = useRef(() => stillRef.current).current

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-20 h-1 origin-left bg-gold" style={{ transform: `scaleX(${progress})` }} />
      <main>
        <CoverSlide isStill={isStill} />
        <InfoSlide />
        <TeamsSlide />
        <FormatSlide still={still} />
        <BracketSlide result={draw.result} />
        <CourtSlide isStill={isStill} />
        <RulesSlide />
        <SanctionSlide />
        <SafetySlide />
        <ArticlesSlide />
        <ClosingSlide />
        <DrawSlide draw={draw} />
      </main>
      <DeckControls deck={deck} still={still} onToggleMotion={() => setStill(!still)} onExport={handleExport} exporting={exporting} />
      {toast && (
        <p role="status" className="fixed bottom-16 left-3.5 z-20 rounded-lg bg-night px-3.5 py-2 text-sm text-white">
          {toast}
        </p>
      )}
    </>
  )
}
