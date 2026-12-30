import { useCallback, useEffect, useRef, useState } from 'react'

const DECK_QUERY = '(min-width: 900px) and (min-height: 520px)'

/** Navigasi slide: tombol, keyboard, clicker, dan skala panggung */
export function useDeck(still) {
  const [current, setCurrent] = useState(0)
  const [total, setTotal] = useState(0)
  const index = useRef(0)
  const lock = useRef(0)
  const slides = () => [...document.querySelectorAll('[data-slide]')]

  const go = useCallback(
    (i) => {
      const list = slides()
      index.current = Math.max(0, Math.min(list.length - 1, i))
      lock.current = Date.now() + 1200
      list[index.current].scrollIntoView({ behavior: still ? 'instant' : 'smooth' })
      setCurrent(index.current)
    },
    [still],
  )

  useEffect(() => {
    const list = slides()
    setTotal(list.length)
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting && Date.now() > lock.current) {
            index.current = list.indexOf(e.target)
            setCurrent(index.current)
          }
        }),
      { rootMargin: '-49% 0px -49% 0px' },
    )
    list.forEach((s) => observer.observe(s))

    const fit = () => document.documentElement.style.setProperty('--k', Math.min(innerWidth / 1280, innerHeight / 720))
    const resize = () => {
      fit()
      if (matchMedia(DECK_QUERY).matches) slides()[index.current].scrollIntoView({ behavior: 'instant' })
    }
    fit()
    addEventListener('resize', resize)
    return () => {
      observer.disconnect()
      removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const onControl = e.target.closest('button, a')
      const steps = { PageDown: 1, ArrowRight: 1, ArrowDown: 1, PageUp: -1, ArrowLeft: -1, ArrowUp: -1 }
      let next
      if (e.key in steps) next = index.current + steps[e.key]
      else if (e.key === ' ' && !onControl) next = index.current + 1
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = Infinity
      else return
      e.preventDefault()
      go(next)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [go])

  return { current, total, go }
}
