import { useEffect, useRef, useState } from 'react'
import Slide from '../components/layout/Slide.jsx'
import { createCourtScene } from '../three/courtScene.js'

const VIEWS = [['miring', 'Tribun'], ['samping', 'Samping net'], ['atas', 'Dari atas']]
const SPECS = [
  ['Net campuran', '2,35 m'],
  ['Area', 'Garis serang 3 m, zona bebas 2 m'],
  ['Bola', 'Standar nomor 5 dari panitia'],
  ['Di setiap lapangan', 'Papan skor, bangku, kotak P3K'],
]

export default function CourtSlide({ isStill }) {
  const container = useRef(null)
  const scene = useRef(null)
  const [view, setView] = useState('miring')
  useEffect(() => {
    scene.current = createCourtScene(container.current, isStill)
    return () => scene.current.dispose()
  }, [isStill])

  return (
    <Slide id="lapangan" tone="night">
      <h2 className="h2">Lapangan 18 x 9 meter</h2>
      <p className="lead">Geser lapangan untuk memutarnya, atau pilih sudut pandang.</p>
      <div className="flex flex-wrap gap-2">
        {VIEWS.map(([key, label]) => (
          <button
            key={key}
            className="btn"
            aria-pressed={view === key}
            onClick={() => {
              setView(key)
              scene.current.setView(key)
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div ref={container} role="img" aria-label="Lapangan voli 3D dengan net dan pemain" className="h-[min(68vh,560px)] deck:h-[390px]" />
      <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {SPECS.map(([label, text]) => (
          <p key={label} className="border-l-3 border-gold pl-3.5 leading-snug">
            <b className="block text-gold">{label}</b>
            {text}
          </p>
        ))}
      </div>
    </Slide>
  )
}
