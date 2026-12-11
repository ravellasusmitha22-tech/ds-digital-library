import { useEffect, useRef } from 'react'
import nightSky from '../assets/night-sky.jpg'

// Fixed positions keep the scene steady between renders.
const EMBERS = [
  { left: 4, top: 92, size: 4, dur: 24, delay: 0, sway: 26 },
  { left: 11, top: 74, size: 3, dur: 31, delay: 4, sway: -20 },
  { left: 18, top: 96, size: 5, dur: 27, delay: 9, sway: 34 },
  { left: 26, top: 82, size: 3, dur: 35, delay: 2, sway: -28 },
  { left: 33, top: 99, size: 4, dur: 29, delay: 12, sway: 22 },
  { left: 41, top: 78, size: 2, dur: 33, delay: 6, sway: 30 },
  { left: 48, top: 94, size: 5, dur: 26, delay: 15, sway: -32 },
  { left: 56, top: 86, size: 3, dur: 37, delay: 3, sway: 24 },
  { left: 63, top: 98, size: 4, dur: 30, delay: 10, sway: -26 },
  { left: 70, top: 80, size: 2, dur: 28, delay: 18, sway: 20 },
  { left: 77, top: 95, size: 5, dur: 34, delay: 5, sway: -30 },
  { left: 84, top: 88, size: 3, dur: 25, delay: 13, sway: 28 },
  { left: 91, top: 97, size: 4, dur: 32, delay: 7, sway: -22 },
  { left: 96, top: 83, size: 2, dur: 36, delay: 16, sway: 26 },
  { left: 58, top: 72, size: 3, dur: 40, delay: 20, sway: 18 },
  { left: 23, top: 68, size: 2, dur: 38, delay: 1, sway: -18 },
]

export default function MagicBackground() {
  const stage = useRef(null)

  useEffect(() => {
    const node = stage.current
    if (!node) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const layers = Array.from(node.querySelectorAll('[data-depth]'))
    let frame = 0
    const place = () => {
      frame = 0
      const y = window.scrollY
      for (const layer of layers) {
        const depth = Number(layer.dataset.depth) || 0
        layer.style.transform = `translate3d(0, ${(-y * depth).toFixed(2)}px, 0)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    place()

    let tiltFrame = 0
    let pointerX = 0
    let pointerY = 0
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const tilt = () => {
      tiltFrame = 0
      node.style.transform = `rotateX(${(pointerY * -1.4).toFixed(2)}deg) rotateY(${(pointerX * 1.8).toFixed(2)}deg)`
    }
    const onMove = (event) => {
      pointerX = event.clientX / window.innerWidth - 0.5
      pointerY = event.clientY / window.innerHeight - 0.5
      if (!tiltFrame) tiltFrame = requestAnimationFrame(tilt)
    }
    if (!coarse) window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (!coarse) window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
      if (tiltFrame) cancelAnimationFrame(tiltFrame)
    }
  }, [])

  return (
    <div ref={stage} className="magic" aria-hidden="true">
      <div className="magic-photo">
        <img src={nightSky} alt="" />
      </div>

      <div className="magic-layer" data-depth="0.04">
        <div className="magic-stars" />
      </div>

      <div className="magic-layer" data-depth="0.08">
        <span className="orb orb-a" />
        <span className="orb orb-b" />
        <span className="orb orb-c" />
      </div>

      <div className="magic-layer magic-embers" data-depth="0.16">
        {EMBERS.map((ember, index) => (
          <span
            key={index}
            className="ember"
            style={{
              left: `${ember.left}%`,
              top: `${ember.top}%`,
              width: `${ember.size}px`,
              height: `${ember.size}px`,
              animationDuration: `${ember.dur}s`,
              animationDelay: `${-ember.delay}s`,
              '--sway': `${ember.sway}px`,
            }}
          />
        ))}
      </div>

      <div className="magic-vignette" />
    </div>
  )
}
