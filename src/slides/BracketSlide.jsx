import { useEffect, useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import BracketTree from '../components/ui/BracketTree.jsx'
import { REGISTERED, TEAM_BY_ID } from '../data/teams.js'

export default function BracketSlide({ result }) {
  const [count, setCount] = useState(result?.length ?? REGISTERED.length)
  useEffect(() => {
    if (result) setCount(result.length)
  }, [result])
  const filled = result?.length === count

  return (
    <Slide id="bagan">
      <h2 className="h2">Jalan menuju juara</h2>
      <p className="lead">Bagan ini otomatis terisi setelah tim dikocok di slide terakhir.</p>
      <div className="mb-2 flex flex-wrap gap-2">
        {[11, 12, 13, 14].map((n) => (
          <button key={n} className="btn" aria-pressed={n === count} onClick={() => setCount(n)}>{n} tim</button>
        ))}
      </div>
      <p className="mb-2" aria-live="polite">
        {count} tim: {count - 8} pertandingan Babak 1, {16 - count} tim langsung ke perempat final, total {count} pertandingan termasuk juara 3.
        {filled && ' Terisi hasil undian.'}
      </p>
      <BracketTree count={count} teamAt={filled ? (k) => TEAM_BY_ID[result[k]] : undefined} />
    </Slide>
  )
}
