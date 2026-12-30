import { useEffect, useRef } from 'react'
import mindId from '../assets/images/mind-id.png'
import valeWhite from '../assets/images/vale-white.png'
import Slide from '../components/layout/Slide.jsx'
import { EVENT } from '../data/event.js'
import { createHeroScene } from '../three/heroScene.js'

export default function CoverSlide({ isStill }) {
  const container = useRef(null)
  const scene = useRef(null)
  useEffect(() => {
    scene.current = createHeroScene(container.current, isStill)
    return () => scene.current.dispose()
  }, [isStill])

  return (
    <Slide id="cover" tone="deep" brand={false} className="grid grid-cols-1 deck:grid! deck:grid-cols-[470px_minmax(0,1fr)] deck:grid-rows-[minmax(0,1fr)_auto] deck:items-center deck:gap-x-2.5">
      <div>
        <div className="mb-5 flex items-center gap-5">
          <img src={valeWhite} alt="Vale" className="w-36" />
          <span className="rounded-lg bg-white px-3 py-2"><img src={mindId} alt="MIND ID" className="h-8.5" /></span>
        </div>
        <h1 className="mb-4 text-[clamp(3.2rem,7.4vw,6rem)] font-extrabold italic deck:text-8xl">
          {EVENT.title.map((word, i) => (
            <span key={word} className="block animate-serve" style={{ animationDelay: `${i * 140}ms` }}>{word}</span>
          ))}
        </h1>
        <p className="text-lg"><b>{EVENT.program}</b><br />{EVENT.company}</p>
        <p className="mt-3 border-l-4 border-gold pl-3.5">
          <b>{EVENT.dates}, pukul {EVENT.time}</b><br />{EVENT.venue}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="rounded-full bg-orange px-4.5 py-2 font-semibold text-ink" onClick={() => scene.current.smash()}>Smash bolanya</button>
          <a href="#tim" className="rounded-full border-2 border-white/50 px-4.5 py-2 font-semibold">Lihat tim peserta</a>
        </div>
        <p className="mt-3.5 text-sm opacity-75 max-deck:hidden">Geser adegan untuk melihat maskot dari samping.</p>
      </div>
      <div ref={container} role="img" aria-label="Maskot ikan dan banteng 3D saling mengoper bola voli" className="h-80 min-w-0 max-deck:order-first deck:h-[580px]" />
      <div aria-hidden="true" className="mt-3.5 min-w-0 overflow-hidden rounded-lg bg-gold py-2.5 font-display text-2xl font-extrabold whitespace-nowrap text-ink deck:col-span-2 deck:mt-0">
        <div className="inline-block animate-ticker">
          {[...EVENT.ticker, ...EVENT.ticker].map((text, i) => (
            <span key={i} className="mr-15">{text}</span>
          ))}
        </div>
      </div>
    </Slide>
  )
}
