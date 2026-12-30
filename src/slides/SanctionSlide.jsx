import { useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { PROTEST, SANCTIONS } from '../data/rules.js'

function FlipCard({ title, text, color }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button className="flip h-57 text-left" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
      <span>
        <span className="flex items-end rounded-2xl p-5.5 font-display text-4xl font-extrabold text-ink" style={{ background: color }}>{title}</span>
        <span className="flex items-center rounded-2xl bg-white p-5.5 font-medium text-ink">{text}</span>
      </span>
    </button>
  )
}

export default function SanctionSlide() {
  return (
    <Slide id="sanksi">
      <h2 className="h2">Sanksi dan protes</h2>
      <p className="lead">Ketuk kartu untuk membaliknya.</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 deck:grid-cols-4">
        {SANCTIONS.map(([title, text, color]) => (
          <FlipCard key={title} title={title} text={text} color={color} />
        ))}
      </div>
      <div className="mt-7 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
        {PROTEST.map(([title, text], i) => (
          <Reveal as="p" key={title} delay={i * 120} className="border-t-3 border-vale pt-2.5">
            <b className="block font-display text-[1.4rem] font-semibold">{title}</b>
            {text}
          </Reveal>
        ))}
      </div>
    </Slide>
  )
}
