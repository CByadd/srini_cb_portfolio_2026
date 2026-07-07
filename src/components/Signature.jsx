import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Signature() {
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const text = textRef.current
      if (!text) return

      const length = 1500

      // Initialize stroke
      gsap.set(text, {
        strokeDasharray: length,
        strokeDashoffset: length,
        fill: 'transparent'
      })

      // Animate stroke drawing
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: text,
          start: 'top 85%',
        }
      })

      tl.to(text, {
        strokeDashoffset: 0,
        duration: 4,
        ease: 'power2.inOut',
      })
        .to(text, {
          fill: '#FF0000',
          duration: 1,
          ease: 'power1.inOut'
        }, '-=1')

    }, textRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="relative flex items-center justify-center pointer-events-none z-20 w-full h-[200px]">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 800 300"
        className="transform -rotate-6"
        style={{ filter: 'drop-shadow(0 0 20px rgba(255,0,0,0.8))' }}
      >
        <text
          ref={textRef}
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke="#FF0000"
          strokeWidth="2"
          style={{
            fontFamily: 'Autography, "Alex Brush", cursive',
            fontSize: '140px',
            fontWeight: 'normal'
          }}
        >
          Srinivash
        </text>
      </svg>
    </div>
  )
}
