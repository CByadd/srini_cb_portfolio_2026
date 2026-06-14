import { useEffect, useRef } from 'react'

/**
 * BackgroundCanvas — RED Particle Dispersion + Generative Noise Art
 *
 * - Red-tinted floating particles with depth
 * - Particle dispersion bursts on mouse proximity
 * - Neural network connection lines in deep red
 * - Mouse-reactive crimson light cone
 * - Generative noise field rendered on canvas
 * - Ambient dark red glow orbs
 */
export default function BackgroundCanvas() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX
      mouseRef.current.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const fov = 400

    // ── Main particles ─────────────────────────────────────────────────────
    const particleCount = 70
    const particles = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 2200,
        y: (Math.random() - 0.5) * 1600,
        z: Math.random() * 800,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        vz: -(Math.random() * 0.25 + 0.12),
        radius: Math.random() * 2.0 + 0.5,
        alpha: Math.random() * 0.5 + 0.15,
        screenX: 0,
        screenY: 0,
        projScale: 0,
      })
    }

    // ── Dispersion particles (burst on mouse proximity) ────────────────────
    const disperseParticles = []
    const MAX_DISPERSE = 40

    const spawnDisperse = (x, y) => {
      if (disperseParticles.length >= MAX_DISPERSE) return
      for (let i = 0; i < 5; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = Math.random() * 2 + 1
        disperseParticles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: Math.random() * 0.02 + 0.015,
          radius: Math.random() * 2.5 + 0.5,
        })
      }
    }

    // ── Ambient glow orbs ──────────────────────────────────────────────────
    const orbs = []
    for (let i = 0; i < 3; i++) {
      orbs.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        radius: Math.random() * 180 + 120,
        alpha: Math.random() * 0.03 + 0.015,
        phase: Math.random() * Math.PI * 2,
      })
    }

    // ── Matrix columns ─────────────────────────────────────────────────────
    const matrixColumnCount = 25
    const matrixColumns = []
    for (let i = 0; i < matrixColumnCount; i++) {
      const angle = (i / matrixColumnCount) * Math.PI * 2
      const radius = Math.random() * 280 + 70
      matrixColumns.push({
        offsetX: Math.cos(angle) * radius,
        offsetY: Math.sin(angle) * radius,
        z: Math.random() * 800,
        dropY: Math.random() * -1200 - 100,
        speed: Math.random() * 1.5 + 0.8,
      })
    }

    // ── Generative noise field state ───────────────────────────────────────
    let noisePhase = 0

    // ── Render loop ────────────────────────────────────────────────────────
    const draw = () => {
      noisePhase += 0.003
      const centerX = canvas.width / 2
      const centerY = canvas.height / 2
      const mouse = mouseRef.current

      // Clear with trail
      ctx.fillStyle = 'rgba(0, 0, 0, 0.14)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // ── Generative noise grid (subtle) ─────────────────────────────────
      const gridSize = 80
      for (let gx = 0; gx < canvas.width; gx += gridSize) {
        for (let gy = 0; gy < canvas.height; gy += gridSize) {
          const noise = Math.sin(gx * 0.01 + noisePhase) * Math.cos(gy * 0.01 + noisePhase * 0.7) * 0.5 + 0.5
          if (noise > 0.6) {
            ctx.fillStyle = `rgba(255, 0, 60, ${(noise - 0.6) * 0.015})`
            ctx.fillRect(gx, gy, 1, 1)
          }
        }
      }

      // ── Ambient glow orbs ──────────────────────────────────────────────
      orbs.forEach((orb) => {
        orb.x += orb.vx
        orb.y += orb.vy
        orb.phase += 0.006

        if (orb.x < -orb.radius || orb.x > canvas.width + orb.radius) orb.vx *= -1
        if (orb.y < -orb.radius || orb.y > canvas.height + orb.radius) orb.vy *= -1

        const pulseAlpha = orb.alpha * (0.7 + 0.3 * Math.sin(orb.phase))
        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius)
        gradient.addColorStop(0, `rgba(255, 0, 60, ${pulseAlpha})`)
        gradient.addColorStop(0.4, `rgba(204, 0, 48, ${pulseAlpha * 0.3})`)
        gradient.addColorStop(1, 'rgba(255, 0, 60, 0)')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2)
        ctx.fill()
      })

      // ── Mouse reactive light ───────────────────────────────────────────
      if (mouse.x > 0 && mouse.y > 0) {
        const mouseGlow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220)
        mouseGlow.addColorStop(0, 'rgba(255, 0, 60, 0.035)')
        mouseGlow.addColorStop(0.35, 'rgba(255, 0, 60, 0.012)')
        mouseGlow.addColorStop(1, 'rgba(255, 0, 60, 0)')
        ctx.fillStyle = mouseGlow
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 220, 0, Math.PI * 2)
        ctx.fill()
      }

      // ── Main particles ─────────────────────────────────────────────────
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz

        if (p.z <= 0) {
          p.z = 800
          p.x = (Math.random() - 0.5) * 2200
          p.y = (Math.random() - 0.5) * 1600
        }

        const scale = fov / (fov + p.z)
        p.projScale = scale
        p.screenX = centerX + p.x * scale
        p.screenY = centerY + p.y * scale

        if (scale <= 0.05) return

        // Mouse proximity → dispersion burst
        if (mouse.x > 0 && mouse.y > 0) {
          const dx = p.screenX - mouse.x
          const dy = p.screenY - mouse.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 80 && Math.random() < 0.02) {
            spawnDisperse(p.screenX, p.screenY)
          }
        }

        const projRadius = p.radius * scale * 2.2
        const projAlpha = p.alpha * Math.min(1, scale * 1.2)

        if (p.screenX >= -20 && p.screenX <= canvas.width + 20 && p.screenY >= -20 && p.screenY <= canvas.height + 20) {
          const gradient = ctx.createRadialGradient(p.screenX, p.screenY, 0, p.screenX, p.screenY, projRadius * 2)
          gradient.addColorStop(0, `rgba(255, 0, 60, ${projAlpha})`)
          gradient.addColorStop(0.3, `rgba(255, 0, 60, ${projAlpha * 0.4})`)
          gradient.addColorStop(1, 'rgba(255, 0, 60, 0)')

          ctx.fillStyle = gradient
          ctx.beginPath()
          ctx.arc(p.screenX, p.screenY, projRadius * 2, 0, Math.PI * 2)
          ctx.fill()
        }
      })

      // ── Connection lines ───────────────────────────────────────────────
      const connectionDist = 130
      ctx.lineWidth = 0.4
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        if (a.projScale < 0.1) continue
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          if (b.projScale < 0.1) continue
          const dx = a.screenX - b.screenX
          const dy = a.screenY - b.screenY
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < connectionDist) {
            const lineAlpha = (1 - dist / connectionDist) * 0.08 * Math.min(a.projScale, b.projScale) * 2
            ctx.strokeStyle = `rgba(255, 0, 60, ${lineAlpha})`
            ctx.beginPath()
            ctx.moveTo(a.screenX, a.screenY)
            ctx.lineTo(b.screenX, b.screenY)
            ctx.stroke()
          }
        }
      }

      // ── Dispersion particles ───────────────────────────────────────────
      for (let i = disperseParticles.length - 1; i >= 0; i--) {
        const dp = disperseParticles[i]
        dp.x += dp.vx
        dp.y += dp.vy
        dp.life -= dp.decay
        dp.vx *= 0.98
        dp.vy *= 0.98

        if (dp.life <= 0) {
          disperseParticles.splice(i, 1)
          continue
        }

        ctx.fillStyle = `rgba(255, 0, 60, ${dp.life * 0.5})`
        ctx.beginPath()
        ctx.arc(dp.x, dp.y, dp.radius * dp.life, 0, Math.PI * 2)
        ctx.fill()
      }

      // ── Matrix dot columns ─────────────────────────────────────────────
      matrixColumns.forEach((c) => {
        const scale = fov / (fov + c.z)
        if (scale <= 0.05) return
        c.dropY += c.speed * scale * 1.1
        if (c.dropY * scale > canvas.height * 1.2) {
          c.dropY = -400
          c.z = Math.random() * 800
        }
        const colX = centerX + c.offsetX * scale
        for (let j = 0; j < 10; j++) {
          const dotY3d = c.dropY - (j * 22)
          const dotY = centerY + dotY3d * scale
          if (dotY > 0 && dotY < canvas.height && colX > 0 && colX < canvas.width) {
            const dotSize = Math.max(0.3, 2.2 * scale * (1 - j * 0.08))
            const dotAlpha = Math.max(0, 0.14 * scale * (1 - j * 0.09))
            ctx.fillStyle = `rgba(255, 0, 60, ${dotAlpha})`
            ctx.beginPath()
            ctx.arc(colX, dotY, dotSize, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      })

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full bg-black -z-10 pointer-events-none"
      style={{ mixBlendMode: 'screen' }}
      aria-hidden="true"
    />
  )
}
