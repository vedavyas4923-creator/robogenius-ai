import { useEffect, useRef } from 'react'
// Lightweight floating-particle background (canvas, no libraries).
export default function Particles() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf
    const pts = Array.from({ length: 60 }, () => ({ x: Math.random(), y: Math.random(), vx: (Math.random() - .5) * 2e-4, vy: (Math.random() - .5) * 2e-4 }))
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight }
    size(); addEventListener('resize', size)
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + 1) % 1; p.y = (p.y + p.vy + 1) % 1
        ctx.fillStyle = 'rgba(0,229,255,.7)'; ctx.fillRect(p.x * w, p.y * h, 2, 2)
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], d = Math.hypot((p.x - q.x) * w, (p.y - q.y) * h)
          if (d < 130) { ctx.strokeStyle = `rgba(0,150,255,${.15 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x * w, p.y * h); ctx.lineTo(q.x * w, q.y * h); ctx.stroke() }
        }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size) }
  }, [])
  return <canvas ref={ref} className="particles" />
}
