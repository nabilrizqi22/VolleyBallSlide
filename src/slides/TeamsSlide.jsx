import Slide from '../components/layout/Slide.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { REGISTERED, TEAMS } from '../data/teams.js'

export default function TeamsSlide() {
  const open = TEAMS.filter((t) => !t.companies.length)
  return (
    <Slide id="tim" tone="white">
      <h2 className="h2 deck:mb-1.5">Tim terdaftar</h2>
      <p className="lead deck:mb-3.5">
        <b>{REGISTERED.length}</b> tim sudah terdaftar dan <b>{open.length}</b> slot belum terisi. Nomor tim bukan posisi di bagan, posisi ditentukan lewat undian.
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-3.5 deck:grid-cols-4 deck:auto-rows-[154px] deck:gap-3">
        {REGISTERED.map(({ id, companies }, i) => (
          <Reveal as="li" key={id} delay={(i % 4) * 90} className="flex flex-col overflow-hidden rounded-[10px] border border-[#bcd5d9] bg-white">
            <h3 className="flex items-baseline justify-between bg-vale px-3.5 py-1.5 text-3xl font-extrabold text-white">
              Tim {id}
              <small className="font-sans text-sm font-medium">{companies.length} perusahaan</small>
            </h3>
            <ul className={`grid flex-1 content-center justify-between gap-x-2 px-3.5 py-2 font-semibold whitespace-nowrap ${companies.length < 3 ? 'grid-cols-1 text-2xl leading-snug' : 'grid-cols-[auto_auto] leading-normal'}`}>
              {companies.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Reveal>
        ))}
        {open.length > 0 && (
          <Reveal as="li" className="flex items-center justify-center rounded-[10px] border-2 border-dashed border-[#7aa0a8] p-3 text-center font-display text-xl font-semibold text-[#47656d]">
            Slot {open.map((t) => t.id).join(', ')}
            <br />belum terisi
          </Reveal>
        )}
      </ul>
    </Slide>
  )
}
