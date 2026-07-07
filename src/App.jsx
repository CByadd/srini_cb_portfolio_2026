import { useState, useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import Hero from './components/Hero'
import About from './components/About'
import Quote from './components/Quote'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import BackgroundCanvas from './components/BackgroundCanvas'
import CinematicOverlay from './components/CinematicOverlay'
import useScrollReveal from './hooks/useScrollReveal'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

// GSAP global configurations


// Forcefully disable normalizeScroll to clear any poisoned event listeners 
// from previous hot-reloads that might be intercepting touch events.
ScrollTrigger.normalizeScroll(false)

// Forcefully strip inline styles that a previous GSAP instance might have permanently 
// left on the DOM during a hot-reload. (These are what actually lock the scroll).
if (typeof document !== 'undefined') {
  document.documentElement.style.touchAction = ''
  document.documentElement.style.overflow = ''
  document.body.style.touchAction = ''
  document.body.style.overflow = ''
  document.body.style.overscrollBehavior = ''
}

// Force scroll to top before the page even unloads
if (typeof window !== 'undefined') {
  window.history.scrollRestoration = 'manual'
  ScrollTrigger.clearScrollMemory('manual')
  window.onbeforeunload = () => {
    window.scrollTo(0, 0)
  }
}

function App() {
  const [loading, setLoading] = useState(true)

  // Mobile-only compositor-thread scroll reveals (replaces GSAP scrub jank)
  useScrollReveal([loading])

  const containerRef = useRef(null)
  const lineRef = useRef(null)
  const boxRef = useRef(null)
  const logoImgRef = useRef(null)
  const logoTextRef = useRef(null)
  const contentRef = useRef(null)

  // Force scroll to top on reload and disable browser scroll restoration
  useEffect(() => {
    window.scrollTo(0, 0)
    // Double-check scroll position after a tiny delay in case browser tries to override
    const timer = setTimeout(() => {
      window.scrollTo(0, 0)
    }, 50)
    return () => clearTimeout(timer)
  }, [])

  // Loading timeline and entrance
  useEffect(() => {
    // GSAP Setup - Use transform scaling instead of width/height for buttery smooth 60fps performance
    gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left', opacity: 1 })
    gsap.set(boxRef.current, { scale: 0, opacity: 0 }) // Uses pre-set CSS width/height
    gsap.set(logoImgRef.current, { opacity: 0, y: 20, scale: 0.8 })
    gsap.set(logoTextRef.current, { opacity: 0, y: 20 })
    gsap.set(contentRef.current, { opacity: 0, scale: 0.96, y: 15 })

    // Create a highly tuned loading timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setLoading(false)
      }
    })

    tl.to(lineRef.current, {
      scaleX: 1,
      duration: 1.2,
      ease: 'power4.inOut'
    })
    .to(boxRef.current, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'back.out(1.2)'
    }, '-=0.2')
    // Animate IN: Logo first, then text
    .to([logoImgRef.current, logoTextRef.current], {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out'
    }, '-=0.2')
    // Animate OUT: Text out first
    .to(logoTextRef.current, {
      opacity: 0,
      y: 10,
      duration: 0.4,
      delay: 2.5, // Increased delay to show loading screen longer
      ease: 'power2.in'
    })
    // Move logo to absolute center vertically since text is gone (visual polish)
    .to(logoImgRef.current, {
      y: 20, 
      duration: 0.4,
      ease: 'power2.inOut'
    }, '<') 
    // Then Logo out
    .to(logoImgRef.current, {
      opacity: 0,
      scale: 0.5,
      duration: 0.4,
      delay: 0.2, 
      ease: 'power3.in'
    })
    // Finally, transition the box out (shrink instead of exploding to 25x to save mobile GPU)
    .to(boxRef.current, {
      scale: 0.9,
      opacity: 0,
      duration: 0.5,
      ease: 'power3.in'
    }, '-=0.1')
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut'
    }, '<+=0.2')
    .to(contentRef.current, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 1.1,
      ease: 'power3.out',
      clearProps: 'transform'
    }, '<+=0.1')

    return () => {
      tl.kill()
    }
  }, [])

  // Initialize Lenis smooth scroll after loading completes
  useEffect(() => {
    if (loading) return

    // Always refresh triggers once loading is done, regardless of device
    // This fixes the bug where mobile triggers were stuck at the scaled-down loading state!
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 100)

    if (window.innerWidth < 768) return // Disable Lenis on mobile — it hijacks touch events

    // Ensure window is at top right before initializing Lenis
    window.scrollTo(0, 0)

    const lenis = new Lenis({
      lerp: 0.08,       // Buttery smooth infinite scroll interpolation
      wheelMultiplier: 1,
      smoothWheel: true,
    })

    // Force Lenis to absolute top immediately
    lenis.scrollTo(0, { immediate: true })

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(lenis.raf)
    }
  }, [loading])

  // Global Smooth Magnetic Snap for all sections (Desktop only)
  useEffect(() => {
    if (loading) return
    if (window.innerWidth < 768) return // Disable on mobile to prevent rubber-banding with native momentum scroll
    
    const sections = gsap.utils.toArray('section, footer')
    
    let pastProjects = false
    let snapTriggers = []

    sections.forEach((sec) => {
      if (pastProjects) return

      const st = ScrollTrigger.create({
        trigger: sec,
        start: 'top bottom',
        end: 'top top',
        snap: {
          snapTo: [0, 1],
          duration: { min: 0.4, max: 0.8 },
          delay: 0.15,
          ease: 'sine.inOut'
        }
      })
      if (sec.id === 'projects') {
        pastProjects = true
      }
      snapTriggers.push(st)
    })

    return () => snapTriggers.forEach(st => st.kill())
  }, [loading])

  return (
    <>
      {/* ── Global cinematic background ─────────────────────────────── */}
      <BackgroundCanvas />

      {/* ── Cinematic overlays (grain, vignette, scan lines) ────────── */}
      <CinematicOverlay />

      {loading && (
        <div
          ref={containerRef}
          className="fixed inset-0 z-[9999] bg-[#000] flex items-center justify-center overflow-hidden"
          aria-live="polite"
          aria-busy="true"
        >
          {/* Loading line — neon red glow */}
          <div
            ref={lineRef}
            className="absolute left-0 w-full h-[2px] origin-left"
            style={{
              background: 'linear-gradient(90deg, transparent, #ff003c, transparent)',
              boxShadow: '0 0 15px rgba(255,0,60,0.6), 0 0 40px rgba(255,0,60,0.2)',
              willChange: 'transform, opacity'
            }}
          />

          {/* Loading box */}
          <div
            ref={boxRef}
            className="w-[340px] h-[240px] bg-black rounded-xl opacity-0 scale-0 flex flex-col items-center justify-center gap-5 overflow-hidden"
            style={{
              border: '1px solid rgba(255,0,60,0.1)',
              boxShadow: 'inset 0 2px 4px rgba(255,0,60,0.05), inset 0 -2px 6px rgba(0,0,0,0.8), 0 10px 30px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,0,60,0.03)',
              willChange: 'transform, opacity'
            }}
          >
            {/* Logo Image */}
            <img 
              ref={logoImgRef}
              src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1779979756/tas0rjthvcud4zyj8mwj.png" 
              alt="logo" 
              className="w-20 h-20 object-contain drop-shadow-2xl" 
            />

            {/* Logo Text & Mobile Warning */}
            <div ref={logoTextRef} className="flex flex-col items-center gap-3">
              <div
                className="text-2xl md:text-3xl font-bold tracking-[0.15em] uppercase text-center"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  background: 'linear-gradient(135deg, #ff003c, #ff3366)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  textShadow: 'none',
                  filter: 'drop-shadow(0 0 12px rgba(255,0,60,0.3))',
                }}
              >
                CB PORTFOLIO
              </div>
              
              <div className="md:hidden text-center font-mono max-w-[280px]">
                <p className="text-[10px] text-zinc-400 leading-relaxed mb-1">
                  According to Your Mobile you Can Experience Lag to Render this App
                </p>
                <p className="text-[11px] font-bold text-[#ff003c] tracking-widest uppercase">
                  Use PC for Best Experience
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={contentRef} style={{ opacity: 0 }}>
        <Hero />
        <About />
        <Quote />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        {/* <Testimonials /> */}
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
