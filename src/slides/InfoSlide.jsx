import { useRef } from 'react'
import poster from '../assets/images/poster.jpg'
import Slide from '../components/layout/Slide.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { EVENT } from '../data/event.js'

export default function InfoSlide() {
  const image = useRef(null)
  const tilt = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    image.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg) scale(1.02)`
  }
  const details = [['Tanggal', EVENT.dates], ['Jam', EVENT.time], ['Tempat', EVENT.venue]]

  return (
    <Slide id="tentang">
      <div className="grid grid-cols-1 gap-10 deck:grid-cols-[660px_minmax(0,1fr)]">
        <div>
          <h2 className="h2">Poster turnamen</h2>
          <div className="perspective-[1000px]" onPointerMove={tilt} onPointerLeave={() => (image.current.style.transform = '')}>
            <img ref={image} src={poster} alt="Poster Volleyball Tournament Bulan K3 Nasional 2027" className="w-full rounded-2xl shadow-2xl transition-transform duration-200" />
          </div>
        </div>
        <div>
          <h2 className="h2">Jadwal dan tempat</h2>
          <ul>
            {details.map(([label, value], i) => (
              <Reveal as="li" key={label} delay={i * 120} className="border-t-3 border-gold pt-2 pb-2.5">
                <h3 className="mb-1 text-2xl font-semibold">{label}</h3>
                <span className="font-display text-[1.7rem] leading-tight font-extrabold text-vale">{value}</span>
              </Reveal>
            ))}
          </ul>
          <p>{EVENT.mapNote}</p>
          <p className="mt-3">Tujuan kita: budaya K3, kebersamaan, dan kebugaran.</p>
          <p className="mt-2 rounded-lg bg-orange px-5 py-4 font-display text-[1.7rem] leading-tight font-extrabold">{EVENT.motto}</p>
        </div>
      </div>
    </Slide>
  )
}
