import esdm from '../assets/images/esdm.png'
import kemnaker from '../assets/images/kemnaker.png'
import mindId from '../assets/images/mind-id.png'
import valeWhite from '../assets/images/vale-white.png'
import Slide from '../components/layout/Slide.jsx'

const PARTNERS = [
  [kemnaker, 'Kementerian Ketenagakerjaan'],
  [esdm, 'Kementerian ESDM'],
  [mindId, 'MIND ID'],
]

export default function ClosingSlide() {
  return (
    <Slide id="penutup" tone="night" brand={false} className="text-center deck:items-center">
      <img src={valeWhite} alt="Vale" className="mx-auto mb-6 w-42" />
      <h2 className="h2">Bermain sportif, bermain selamat.</h2>
      <p>Masukan dan hasil kesepakatan dicatat dalam berita acara.</p>
      <div className="mt-7 inline-flex flex-wrap justify-center gap-6 rounded-[10px] bg-white px-6 py-3.5">
        {PARTNERS.map(([src, alt]) => (
          <img key={alt} src={src} alt={alt} className="h-11 max-w-37 object-contain" />
        ))}
      </div>
    </Slide>
  )
}
