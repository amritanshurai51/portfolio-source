import { useEffect, useRef } from 'react'

export default function BubbleCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight

    const resize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    // Create bubbles
    const NUM = 38
    const bubbles = Array.from({ length: NUM }, (_, i) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: 4 + Math.random() * 70,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -0.15 - Math.random() * 0.35,
      opacity: 0.04 + Math.random() * 0.12,
      hue: Math.random() < 0.5 ? 190 : (Math.random() < 0.5 ? 270 : 320),
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: 0.008 + Math.random() * 0.015,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      bubbles.forEach(b => {
        b.pulse += b.pulseSpeed
        const r = b.r + Math.sin(b.pulse) * b.r * 0.06
        b.x += b.vx
        b.y += b.vy
        if (b.y + r < 0) { b.y = H + r; b.x = Math.random() * W }
        if (b.x + r < 0) b.x = W + r
        if (b.x - r > W) b.x = -r

        // outer glow
        const glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, r * 2.2)
        glow.addColorStop(0, `hsla(${b.hue}, 90%, 65%, ${b.opacity * 0.5})`)
        glow.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(b.x, b.y, r * 2.2, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.fill()

        // bubble body
        const grad = ctx.createRadialGradient(b.x - r * 0.3, b.y - r * 0.3, r * 0.05, b.x, b.y, r)
        grad.addColorStop(0, `hsla(${b.hue}, 80%, 80%, ${b.opacity * 1.2})`)
        grad.addColorStop(0.6, `hsla(${b.hue}, 80%, 60%, ${b.opacity})`)
        grad.addColorStop(1, `hsla(${b.hue}, 80%, 50%, 0)`)
        ctx.beginPath()
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        // rim
        ctx.beginPath()
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2)
        ctx.strokeStyle = `hsla(${b.hue}, 90%, 75%, ${b.opacity * 1.5})`
        ctx.lineWidth = 0.6
        ctx.stroke()

        // highlight
        ctx.beginPath()
        ctx.arc(b.x - r * 0.28, b.y - r * 0.28, r * 0.22, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${b.opacity * 1.2})`
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} id="bubble-canvas" className="fixed inset-0 z-0 pointer-events-none" />
}
