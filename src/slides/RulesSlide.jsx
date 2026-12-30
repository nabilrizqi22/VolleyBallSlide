import { useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { PLAY_RULES } from '../data/rules.js'

// posisi 1..6 dalam persen, net di atas
const POSITIONS = [[78, 78], [78, 24], [50, 24], [22, 24], [22, 78], [50, 78]]

export default function RulesSlide() {
  const [turn, setTurn] = useState(0)
  return (
    <Slide id="aturan">
      <h2 className="h2">Aturan main</h2>
      <div className="grid items-start gap-11 deck:grid-cols-[450px_minmax(0,1fr)]">
        <div>
          <div className="relative m-3.5 mt-5 aspect-square border-4 border-white bg-orange shadow-[0_0_0_14px_var(--color-deep)] deck:w-[400px]">
            <div className="absolute inset-x-0 top-1/3 border-t-3 border-white" />
            <div className="absolute -inset-x-3.5 -top-4.5 bg-ink text-center text-sm leading-[22px] font-semibold text-white">NET</div>
            {[0, 1, 2, 3, 4, 5].map((player) => {
              const position = (player - (turn % 6) + 6) % 6
              const [left, top] = POSITIONS[position]
              return (
                <i
                  key={player}
                  className={`absolute -m-6.5 grid size-13 place-items-center rounded-full font-display text-xl font-extrabold not-italic transition-all duration-700 ${position === 0 ? 'bg-gold ring-6 ring-white/60' : 'bg-white'}`}
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  P{player + 1}
                </i>
              )
            })}
          </div>
          <p className="mt-7 mb-3" aria-live="polite">
            <b>P{(turn % 6) + 1} melakukan servis.</b> Posisi berputar searah jarum jam saat tim merebut servis.
          </p>
          <button className="btn" onClick={() => setTurn(turn + 1)}>Rebut servis, lalu rotasi</button>
        </div>
        <ul>
          {PLAY_RULES.map(([title, text]) => (
            <Reveal as="li" key={title} className="border-b border-[#bcd5d9] py-2 leading-normal">
              <b className="block font-display text-[1.45rem] font-semibold text-vale">{title}</b>
              {text}
            </Reveal>
          ))}
        </ul>
      </div>
    </Slide>
  )
}
