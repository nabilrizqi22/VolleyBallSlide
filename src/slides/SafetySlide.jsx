import Slide from '../components/layout/Slide.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { SAFETY } from '../data/rules.js'

export default function SafetySlide() {
  return (
    <Slide id="k3" tone="deep">
      <h2 className="h2">K3 berlaku di dalam lapangan</h2>
      <p className="lead">Pertandingan dapat dihentikan saat hujan, petir, atau suhu ekstrem.</p>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8 deck:grid-cols-3">
        {SAFETY.map(([title, text]) => (
          <Reveal as="li" key={title} className="border-t-3 border-gold pt-4 pb-4 deck:text-xl">
            <h3 className="mb-1.5 text-2xl font-semibold">{title}</h3>
            {text}
          </Reveal>
        ))}
      </ul>
    </Slide>
  )
}
