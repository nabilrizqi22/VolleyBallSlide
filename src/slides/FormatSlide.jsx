import Slide from '../components/layout/Slide.jsx'
import CountUp from '../components/ui/CountUp.jsx'
import { useInView } from '../hooks/useInView.js'

const NUMBERS = [
  [25, 'poin untuk set 1 dan 2, maksimal 30'],
  [15, 'poin untuk set 3, maksimal 17'],
  [10, 'pemain maksimal per tim, minimal 6 untuk mulai'],
  [1, 'pemain putri minimal di lapangan setiap saat'],
]
const TIMELINE = [
  ['-15 menit', 'Tim hadir lengkap, berseragam, menyerahkan line-up.'],
  ['Jadwal', 'Pertandingan dimulai sesuai jadwal.'],
  ['+10 menit', 'Belum ada 6 pemain siap: kalah WO, skor 0-2 dan gugur.'],
]

export default function FormatSlide({ still }) {
  const [line, visible] = useInView()
  return (
    <Slide id="format" tone="deep">
      <h2 className="h2">Gugur langsung, best of 3</h2>
      <p className="lead">Tanpa fase grup. Tim yang kalah langsung gugur, dan setiap reli menghasilkan poin.</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8">
        {NUMBERS.map(([n, text]) => (
          <div key={text} className="border-t-3 border-gold pt-3.5">
            <CountUp to={n} still={still} className="block font-display text-[5.2rem] leading-none font-extrabold text-gold" />
            {text}
          </div>
        ))}
      </div>
      <h2 className="mt-11 mb-3.5 text-4xl font-extrabold">Datang lebih awal, atau WO</h2>
      <div ref={line}>
        <div className={`h-1.5 origin-left bg-linear-to-r from-vale via-gold to-[#d64545] transition-transform duration-[1800ms] ${visible ? '' : 'scale-x-0'}`} />
        <div className="grid gap-4.5 deck:grid-cols-3">
          {TIMELINE.map(([time, text]) => (
            <div key={time} className="pt-4.5">
              <span className="block font-display text-5xl font-extrabold text-gold">{time}</span>
              {text}
            </div>
          ))}
        </div>
      </div>
    </Slide>
  )
}
