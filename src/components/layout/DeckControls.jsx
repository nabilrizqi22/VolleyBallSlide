const button = 'rounded-full px-3 py-1 text-sm font-semibold hover:bg-vale sm:text-[15px]'

function toggleFullscreen() {
  const request = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()
  request?.catch(() => {})
}

export default function DeckControls({ deck, still, exporting, onToggleMotion, onExport }) {
  return (
    <div
      role="group"
      aria-label="Kontrol slide"
      className="fixed right-2 bottom-3 z-20 flex items-center gap-0.5 rounded-full border border-white/20 bg-night p-1 whitespace-nowrap text-white shadow-xl sm:right-3.5"
    >
      <button className={button} onClick={() => deck.go(deck.current - 1)} aria-label="Slide sebelumnya">&#9664;</button>
      <span className="min-w-14 text-center text-sm font-semibold">{deck.current + 1} / {deck.total}</span>
      <button className={button} onClick={() => deck.go(deck.current + 1)} aria-label="Slide berikutnya">&#9654;</button>
      <button className={`${button} max-sm:hidden`} onClick={toggleFullscreen}>Layar penuh</button>
      <button className={button} onClick={onExport} disabled={exporting}>Export PDF</button>
      <button className={button} onClick={onToggleMotion}>{still ? 'Putar' : 'Jeda'} animasi</button>
    </div>
  )
}
