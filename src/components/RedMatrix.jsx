import { useEffect, useRef } from 'react'

export default function RedMatrix() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = canvas.width = window.innerWidth
    let height = canvas.height = window.innerHeight

    // Katakana + Latin + Numerals for the classic Matrix look
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッン'.split('')
    
    const fontSize = 16
    let columns = Math.floor(width / fontSize)
    let drops = []

    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * -100 // Stagger initial drops
    }

    const draw = () => {
      // Translucent black background creates the fading trail
      ctx.fillStyle = 'rgba(0, 0, 0, 0.08)'
      ctx.fillRect(0, 0, width, height)

      ctx.font = fontSize + 'px "JetBrains Mono", monospace'

      for (let i = 0; i < drops.length; i++) {
        // Drop is above screen, just increment and skip drawing
        if (drops[i] < 0) {
          drops[i]++
          continue
        }

        const text = chars[Math.floor(Math.random() * chars.length)]
        
        // Randomly make some characters white for a "head of the trail" effect
        if (Math.random() > 0.95) {
          ctx.fillStyle = '#ffffff'
        } else {
          ctx.fillStyle = '#ff003c' // Blazing red
        }
        
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)

        // Reset drop to top randomly after it crosses the screen
        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0
        }
        drops[i]++
      }
    }

    let interval = setInterval(draw, 33)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      columns = Math.floor(width / fontSize)
      const newDrops = []
      for (let x = 0; x < columns; x++) {
        newDrops[x] = Math.random() * -100
      }
      drops = newDrops
    }
    
    window.addEventListener('resize', handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full opacity-30 pointer-events-none z-0" 
      style={{ mixBlendMode: 'screen' }}
    />
  )
}
