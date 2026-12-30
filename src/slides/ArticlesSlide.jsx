import { useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import { ARTICLES } from '../data/rules.js'

export default function ArticlesSlide() {
  const [active, setActive] = useState(0)
  const [title, points] = ARTICLES[active]
  return (
    <Slide id="pasal">
      <h2 className="h2">Peraturan lengkap</h2>
      <p className="lead">Pilih pasal untuk membaca ringkasannya.</p>
      <div className="grid grid-cols-1 gap-5 deck:h-[460px] deck:grid-cols-[420px_minmax(0,1fr)]">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] content-start gap-2 deck:grid-cols-2">
          {ARTICLES.map(([name], i) => (
            <button
              key={name}
              className="rounded-lg border-2 border-[#bcd5d9] bg-white px-3 py-1.5 text-left text-[15px] font-semibold hover:border-vale hover:bg-vale hover:text-white aria-pressed:border-vale aria-pressed:bg-vale aria-pressed:text-white"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <article aria-live="polite" className="rounded-lg rounded-tr-[34px] border-b-6 border-gold bg-white px-7 py-6">
          <h3 className="mb-1.5 text-3xl font-semibold">Pasal {title}</h3>
          <ul className="list-disc pl-5">
            {points.map((point) => (
              <li key={point} className="mt-2">{point}</li>
            ))}
          </ul>
        </article>
      </div>
    </Slide>
  )
}
