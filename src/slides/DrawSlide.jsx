import { useEffect, useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import BracketTree from '../components/ui/BracketTree.jsx'
import { TEAMS, TEAM_BY_ID } from '../data/teams.js'
import { buildBracket } from '../lib/bracket.js'

function resultText(ids) {
  const { boxes } = buildBracket(ids.length, (k) => TEAM_BY_ID[ids[k]])
  const lines = boxes
    .filter((b) => b.rows.some((r) => r.isTeam))
    .map((b) => `${b.tag}: ${b.rows.map((r) => (r.detail ? `${r.name} (${r.detail})` : r.name)).join(' vs ')}`)
  return ['Hasil undian Volleyball Tournament Bulan K3 2027', ...lines].join('\n')
}

export default function DrawSlide({ draw }) {
  const { result, selected, spinning, message, setMessage, toggle, start, clear } = draw
  const [armed, setArmed] = useState(false) // kocok ulang butuh dua klik
  const busy = Boolean(spinning)
  const count = selected.size
  const shown = spinning ?? result

  useEffect(() => {
    if (!armed) return
    const id = setTimeout(() => setArmed(false), 3000)
    return () => clearTimeout(id)
  }, [armed])

  const shuffleTeams = () => {
    if (result && !armed) return setArmed(true)
    setArmed(false)
    start()
  }
  const copy = () =>
    navigator.clipboard.writeText(resultText(result)).then(
      () => setMessage('Hasil undian disalin.'),
      () => setMessage('Tidak bisa menyalin. Silakan screenshot bagannya.'),
    )

  return (
    <Slide id="kocoktim">
      <h2 className="h2 deck:mb-1">Kocok tim</h2>
      <p className="lead deck:mb-2.5">Matikan atau nyalakan tim yang ikut, lalu kocok. Hasil tersimpan di browser ini saja.</p>
      <div className="mb-2.5 flex flex-wrap gap-1.5">
        {TEAMS.map(({ id }) => (
          <button
            key={id}
            className="rounded-full border-2 border-[#bcd5d9] px-2.5 py-0.5 text-sm font-semibold text-[#5d7a82] aria-pressed:border-vale aria-pressed:bg-vale aria-pressed:text-white"
            aria-pressed={selected.has(id)}
            disabled={busy}
            onClick={() => toggle(id)}
          >
            Tim {id}
          </button>
        ))}
      </div>
      <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
        <button className="rounded-full bg-orange px-7 py-2 text-lg font-semibold" disabled={busy || count < 8} onClick={shuffleTeams}>
          {armed ? 'Klik lagi untuk kocok ulang' : result ? 'Kocok ulang' : 'Kocok tim'}
        </button>
        {result && !busy && (
          <>
            <button className="btn" onClick={copy}>Salin hasil</button>
            <button className="btn" onClick={clear}>Hapus hasil</button>
          </>
        )}
        <span aria-live="polite">{message || `${count} tim ikut diundi.`}</span>
      </div>
      {count < 8 ? (
        <p className="py-8">Pilih minimal 8 tim untuk membuat bagan.</p>
      ) : (
        <BracketTree count={shown?.length ?? count} teamAt={shown ? (k) => TEAM_BY_ID[shown[k]] : undefined} />
      )}
    </Slide>
  )
}
