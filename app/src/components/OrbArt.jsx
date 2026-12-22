import { useEffect, useRef } from 'react'

const waveBars = [14, 30, 50, 36, 22, 39, 17]

function animateCanvas(canvas, { home, busy, light }) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let frame

  function draw() {
    cancelAnimationFrame(frame)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return

    const ratio = Math.min(window.devicePixelRatio, 2)
    const wide = home && window.innerWidth > 620
    const cx = wide ? .76 : .5
    const reduced = preference.matches
    let last = -100

    canvas.width = w * ratio
    canvas.height = h * ratio
    ctx.scale(ratio, ratio)

    const gradient = ctx.createLinearGradient(0, 0, w, 0)
    gradient.addColorStop(0, 'transparent')
    if (wide) gradient.addColorStop(.34, 'transparent')
    gradient.addColorStop(wide ? .57 : .22, '#358aff')
    gradient.addColorStop(cx - .06, '#69e5ff')
    gradient.addColorStop(cx + .07, '#9673ff')
    gradient.addColorStop(1, '#ff87eb')

    function paint(ms) {
      if (!reduced) frame = requestAnimationFrame(paint)
      if (ms - last < 32) return
      last = ms
      const time = ms * (busy ? .003 : .00065)

      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = light ? 'source-over' : 'lighter'
      ctx.strokeStyle = gradient
      ctx.fillStyle = gradient

      for (let i = 0; i < 180; i++) {
        const x = i * 137.39 % w
        const y = h * (.5 + .44 * Math.sin(i * i * 45.2)) + 6 * Math.cos(i + time)
        const radius = .55 + (i % 11) / 10
        ctx.globalAlpha = .35 + .28 * Math.sin(i + time * 2)
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, 2 * Math.PI)
        ctx.fill()
        if (i % 13 === 0) {
          ctx.fillRect(x - 4, y - .5, 8, 1)
          ctx.fillRect(x - .5, y - 4, 1, 8)
        }
      }

      for (let j = 0; j < 3; j++) {
        for (let line = 0; line < 32; line++) {
          const u = line / 31
          const phase = time * (j === 1 ? -1 : 1) + j * 2.3
          ctx.beginPath()
          ctx.globalAlpha = (.065 + .13 * u ** 4) * (light ? 1.5 : 1)
          ctx.lineWidth = line === 31 ? 1.5 : .75
          for (let x = wide ? w * .32 : 0; x <= w + 5; x += 5) {
            const a = (x / w - cx) * (wide ? 15 : 10)
            const y = h * (.5 + (.09 + .035 * j + .065 * u) * Math.sin(a + phase * .58 + u * 1.55)
              + .065 * Math.sin(a * 1.76 - phase + u * .8) + .08 * Math.cos(a * .53 + phase + 2 * u))
            ctx.lineTo(x, y)
          }
          ctx.stroke()
        }
      }
    }

    paint(0)
  }

  const observer = new ResizeObserver(draw)
  observer.observe(canvas)
  window.addEventListener('resize', draw)
  preference.addEventListener('change', draw)
  draw()

  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    window.removeEventListener('resize', draw)
    preference.removeEventListener('change', draw)
  }
}

export default function OrbArt({ home = false, busy = false, light }) {
  const ref = useRef(null)
  useEffect(() => animateCanvas(ref.current, { home, busy, light }), [home, busy, light])

  return (
    <div className="art" aria-hidden="true">
      <canvas ref={ref} />
      <div className="orb">
        {waveBars.map((height, i) => <i key={height} style={{ '--h': height + '%', '--d': -i * .42 + 's' }} />)}
      </div>
    </div>
  )
}
