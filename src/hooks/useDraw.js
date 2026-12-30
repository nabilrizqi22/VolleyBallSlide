import { useEffect, useRef, useState } from 'react'
import { OFFICIAL_DRAW, REGISTERED, TEAM_BY_ID } from '../data/teams.js'
import { pick, shuffle } from '../lib/shuffle.js'

const STORAGE_KEY = 'voli-k3-undian'

function readSaved() {
  if (OFFICIAL_DRAW) return OFFICIAL_DRAW
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (saved?.ids.every((id) => TEAM_BY_ID[id])) return saved.ids
  } catch {
    /* penyimpanan tidak tersedia */
  }
  return null
}

function save(ids) {
  try {
    if (ids) localStorage.setItem(STORAGE_KEY, JSON.stringify({ ids }))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* penyimpanan tidak tersedia */
  }
}

/** Status kocok tim, dipakai bersama oleh slide bagan, slide kocok, dan export PDF */
export function useDraw(still) {
  const [result, setResult] = useState(readSaved)
  const [selected, setSelected] = useState(() => new Set(readSaved() ?? REGISTERED.map((t) => t.id)))
  const [spinning, setSpinning] = useState(null) // nama yang sedang berputar
  const [message, setMessage] = useState(() => (result ? 'Menampilkan hasil undian tersimpan.' : ''))
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  const update = (ids, text) => {
    setResult(ids)
    save(ids)
    setMessage(text)
  }

  const toggle = (id) => {
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
    update(null, `${next.size} tim ikut diundi.`)
  }

  const start = () => {
    const list = [...selected]
    const ids = shuffle(list)
    const finish = () => {
      setSpinning(null)
      const clock = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      update(ids, `Undian selesai pukul ${clock}.`)
    }
    if (still) return finish()
    setResult(null)
    setMessage('Mengocok tim...')
    const began = performance.now()
    const spin = () => {
      const locked = Math.floor((performance.now() - began - 1200) / 220)
      if (locked >= ids.length) return finish()
      setSpinning(ids.map((id, k) => (k < locked ? id : pick(list))))
      timer.current = setTimeout(spin, 90)
    }
    spin()
  }

  const clear = () => update(null, 'Hasil undian dihapus.')

  return { result, selected, spinning, message, setMessage, toggle, start, clear }
}
