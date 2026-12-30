import mindId from '../../assets/images/mind-id.png'
import vale from '../../assets/images/vale.png'

export default function Brand() {
  return (
    <div className="mt-5 inline-flex items-center gap-3.5 self-start rounded-lg bg-white px-3 py-1 deck:absolute deck:bottom-2.5 deck:left-13 deck:mt-0">
      <img src={vale} alt="Vale" className="h-5.5" />
      <img src={mindId} alt="MIND ID" className="h-5.5" />
    </div>
  )
}
