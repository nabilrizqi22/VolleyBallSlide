import Brand from './Brand.jsx'

const TONES = {
  mist: 'bg-mist text-ink',
  white: 'bg-[#f7fbfb] text-ink',
  deep: 'bg-deep text-white',
  night: 'bg-night text-white',
}

/** Satu layar. Di layar lebar isinya berada di panggung 1280x720 yang diskalakan mengikuti jendela */
export default function Slide({ id, tone = 'mist', brand = true, className = '', children }) {
  return (
    <section
      id={id}
      data-slide
      className={`relative flex min-h-svh flex-col justify-center px-5.5 pt-12 pb-24 deck:h-dvh deck:min-h-0 deck:snap-start deck:snap-always deck:overflow-hidden deck:p-0 ${TONES[tone]}`}
    >
      <div
        className={`mx-auto w-full max-w-[1176px] deck:absolute deck:top-1/2 deck:left-1/2 deck:flex deck:h-[720px] deck:w-[1280px] deck:max-w-none deck:-translate-1/2 deck:scale-(--k) deck:flex-col deck:justify-center deck:px-13 deck:pt-9 deck:pb-13 ${className}`}
      >
        {children}
        {brand && <Brand />}
      </div>
    </section>
  )
}
