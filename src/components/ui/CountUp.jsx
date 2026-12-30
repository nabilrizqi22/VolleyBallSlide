import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView.js'

export default function CountUp({ to, still, className }) {
  const [ref, visible] = useInView()
  const [value, setValue] = useState(to)
  useEffect(() => {
    if (!visible || still) return setValue(to)
    const began = performance.now()
    let frame
    const tick = (now) => {
      const k = Math.min(1, (now - began) / 1100)
      setValue(Math.round(to * (1 - (1 - k) ** 3)))
      if (k < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [visible, still, to])
  return <span ref={ref} className={className}>{value}</span>
}
