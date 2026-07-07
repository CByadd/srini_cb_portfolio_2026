import { useRef, useEffect, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RedMatrix from './RedMatrix'

gsap.registerPlugin(ScrollTrigger)

export default function Quote() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Enter Animation - text rises and fades in
      //    Using fromTo so it never gets stuck invisible
      gsap.fromTo(
        textRef.current,
        { y: 80, opacity: 0, scale: 0.9, transformPerspective: 1000 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center center',
            scrub: 1, 
          },
        }
      )

      // 2. Pin and Color Fill (Scrubbed with Scroll)
      const isMobile = window.innerWidth < 768;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: isMobile ? 'top top' : 'center center',
          end: '+=150%', // Pins for 1.5x viewport height (1x for wipe, 0.5x for holding)
          pin: true,
          scrub: true,
          anticipatePin: 1,
        }
      })

      // Animates the clip-path to wipe the colored text over the dark text
      tl.to('.quote-reveal-layer', {
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
        ease: 'none',
        duration: 1
      })
      
      // Add a dummy pause so the fully red text holds on screen while scrolling continues
      tl.to({}, { duration: 0.5 })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-[100svh] flex items-center justify-center py-20 px-6 md:px-12 bg-black z-30 overflow-hidden"
    >
      {/* Red Matrix Background */}
      <div className="absolute inset-0 z-0">
        <RedMatrix />
      </div>

      {/* Cinematic Background Glow */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-center justify-center">
        <div className="w-[80vw] h-[40vh] bg-[radial-gradient(ellipse_at_center,_#ff003c_0%,_transparent_70%)] blur-[150px] rounded-full"></div>
      </div>

      {/* Quote Container */}
      <div 
        ref={textRef}
        className="relative z-10 w-full max-w-6xl mx-auto text-center" 
      >
        <span 
          className="text-xs tracking-[0.3em] text-[#ff003c] uppercase block mb-8"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          // Core Philosophy
        </span>
        
        <div className="relative">
          {/* Base Layer (Dark Gray, always visible beneath) */}
          <h2 
            className="text-4xl md:text-6xl lg:text-[90px] font-black uppercase leading-[1.1] tracking-tighter text-zinc-800"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            I am Not a <span>Vibe Code Developer</span>, <br className="hidden md:block" />
            I am a <span>Developer</span> with an <br className="hidden md:block" />
            <span>Engineering</span> Mindset.
          </h2>

          {/* Reveal Layer (White + Blazing Red Highlights, wiped in by clip-path) */}
          <h2 
            className="quote-reveal-layer absolute top-0 left-0 w-full text-4xl md:text-6xl lg:text-[90px] font-black uppercase leading-[1.1] tracking-tighter text-zinc-100"
            style={{ 
              fontFamily: 'var(--font-display)',
              clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', // Starts hidden (0 width)
            }}
          >
            I am Not a <span className="text-zinc-600 animate-flicker">Vibe Code Developer</span>, <br className="hidden md:block" />
            I am a <span className="text-[#ff003c] drop-shadow-[0_0_15px_rgba(255,0,60,0.6)]">Developer</span> with an <br className="hidden md:block" />
            <span className="text-[#ff003c] drop-shadow-[0_0_15px_rgba(255,0,60,0.6)]">Engineering</span> Mindset.
          </h2>
        </div>
      </div>
    </section>
  )
}
