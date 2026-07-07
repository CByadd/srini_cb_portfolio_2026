import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { motion } from 'framer-motion'

function ScramblerLetter({ letter, index, accent }) {
  const [displayLetter, setDisplayLetter] = useState(letter)
  const [particles, setParticles] = useState([])

  const handleMouseEnter = () => {
    let count = 0
    const interval = setInterval(() => {
      const randomChar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}|:"<>?'[Math.floor(Math.random() * 40)]
      setDisplayLetter(randomChar)
      count++
      if (count > 5) {
        clearInterval(interval)
        setDisplayLetter(letter)
      }
    }, 45)

    const newParticles = Array.from({ length: 6 }).map(() => {
      const angle = Math.random() * Math.PI * 2
      const distance = Math.random() * 50 + 20
      return {
        id: Math.random(),
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance,
      }
    })
    setParticles(newParticles)
  }

  return (
    <motion.span
      className="inline-block relative cursor-pointer select-none"
      onMouseEnter={handleMouseEnter}
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: 'spring',
        damping: 14,
        stiffness: 110,
        delay: index * 0.05,
      }}
      whileHover={{
        scale: 1.25,
        color: accent ? 'var(--accent)' : '#ffffff',
        textShadow: accent ? '0 0 10px rgba(var(--accent-rgb),0.8)' : '0 0 8px rgba(255,255,255,0.8)',
        transition: { duration: 0.15 }
      }}
    >
      {displayLetter}

      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute w-[3px] h-[3px] rounded-full pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            background: accent ? 'var(--accent)' : '#ffffff',
            boxShadow: accent ? '0 0 4px var(--accent)' : '0 0 4px #ffffff',
            animation: 'particle-disperse 0.6s cubic-bezier(0.1, 0.8, 0.3, 1) forwards',
            '--dx': `${p.dx}px`,
            '--dy': `${p.dy}px`
          }}
          onAnimationEnd={() => {
            setParticles(prev => prev.filter(item => item.id !== p.id))
          }}
        />
      ))}
    </motion.span>
  )
}

function KineticTitle({ text, className, style, accent }) {
  const letters = Array.from(text)
  return (
    <span className={className} style={style}>
      {letters.map((char, index) => {
        if (char === ' ') return <span key={index} className="inline-block">&nbsp;</span>
        return (
          <ScramblerLetter key={index} letter={char} index={index} accent={accent} />
        )
      })}
    </span>
  )
}

// Replace this with your actual avatar import
// import avatar from '../assets/subject_avatar.png'
const avatar = 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1779909915/nsmf6dyn3anmxwcsy8g1.png' // placeholder - swap with your actual image

export default function Hero() {
  const cardRef = useRef(null)
  const glowRef = useRef(null)
  const sectionRef = useRef(null)
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)

  // ── Entrance & Floating animations ───────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.hero-logo', { opacity: 0, y: -20, duration: 0.6 })
        .from('.watermark-char', { opacity: 0, scale: 0.9, y: 15, stagger: 0.07, duration: 0.8 }, '-=0.4')
        .from('.hero-tag', { opacity: 0, x: -30, duration: 0.6 }, '-=0.6')
        .from('.hero-name', { opacity: 0, x: -40, duration: 0.7 }, '-=0.4')
        .from('.hero-card', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
        .from('.hero-roles', { opacity: 0, x: 40, duration: 0.7 }, '-=0.6')
        .from('.hero-footer', { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')

      // Faint organic wandering for background glow blobs
      gsap.to(blob1Ref.current, {
        x: 'random(-100, 100)vw',
        y: 'random(-100, 100)vh',
        duration: 'random(12, 20)',
        repeat: -1,
        repeatRefresh: true,
        ease: 'sine.inOut'
      })

      gsap.to(blob2Ref.current, {
        x: 'random(-100, 100)vw',
        y: 'random(-100, 100)vh',
        duration: 'random(15, 25)',
        repeat: -1,
        repeatRefresh: true,
        ease: 'sine.inOut'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // ── 3-D tilt handlers ────────────────────────────────────────────────────
  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(cardRef.current, {
      rotateX: -y / 15,
      rotateY: x / 15,
      transformPerspective: 1000,
      ease: 'power1.out',
      duration: 0.3,
    })
    gsap.to(glowRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      opacity: 0.75,
      duration: 0.3,
    })
  }

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, ease: 'power2.out', duration: 0.6 })
    gsap.to(glowRef.current, { x: 0, y: 0, opacity: 0.3, duration: 0.6 })
  }

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] bg-transparent flex flex-col justify-between p-4 md:p-12 overflow-hidden select-none"
      style={{ minHeight: 'max(100svh, 650px)' }}
    >
      {/* ── Ambient Background Glow Blobs ────────────────────────── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          ref={blob1Ref}
          className="absolute w-[450px] h-[450px] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: 'rgba(var(--accent-rgb), 0.06)',
            animation: 'breathe 8s ease-in-out infinite',
          }}
        />
        <div
          ref={blob2Ref}
          className="absolute w-[400px] h-[400px] rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: 'rgba(var(--accent-bright-rgb), 0.05)',
            animation: 'breathe 10s ease-in-out infinite 2s',
          }}
        />
      </div>

      {/* ── Watermark ───────────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center gap-[2vw] text-[18vw] md:text-[25vw] font-black uppercase tracking-[-0.05em] select-none z-0"
      >
        {'DEVELOP'.split('').map((char, i) => (
          <span
            key={i}
            style={{
              WebkitTextStroke: '1.5px rgba(var(--accent-rgb), 0.22)',
              color: 'transparent',
              filter: 'drop-shadow(0 0 20px rgba(var(--accent-rgb), 0.08))',
            }}
            className="watermark-char inline-block"
          >
            {char}
          </span>
        ))}
      </div>

      {/* ── Logo ────────────────────────────────────────────────────────── */}
      <div className="hero-logo absolute top-6 left-6 md:top-[3vw] md:left-[3vw] z-20">
        <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1779979756/tas0rjthvcud4zyj8mwj.png" alt="logo" className="w-16 h-16 md:w-[6vw] md:h-[6vw] object-contain" />
      </div>

      {/* ── Top Right Roles ─────────────────────────────────────────────── */}
      <div className="hero-roles absolute top-6 right-6 md:top-[3vw] md:right-[3vw] text-center z-20 flex flex-col gap-3 md:gap-[1vw] items-start md:items-center">
        <div className="text-left">
          <span
            className="text-[10px] md:text-[0.8vw] tracking-widest block mb-1 md:mb-[0.2vw]"
            style={{ fontFamily: "var(--font-mono)", color: 'var(--accent)' }}
          >
            01
          </span>
          <h2
            className="text-3xl sm:text-4xl md:text-[5vw] font-black leading-none tracking-tight uppercase text-white m-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Develop<span className="neon-text" style={{ color: 'var(--accent)' }}>er</span>
          </h2>
        </div>

        {/* Animator */}
        <div className="text-left">
          <span
            className="text-[10px] md:text-[0.8vw] tracking-widest block mb-1 md:mb-[0.2vw]"
            style={{ fontFamily: "var(--font-mono)", color: 'var(--accent)' }}
          >
            02
          </span>
          <h3 className="text-2xl sm:text-3xl md:text-[3.5vw] font-black leading-none tracking-tight uppercase text-white m-0 flex items-center gap-2 md:gap-[0.5vw]">
            <span
              className="font-light"
              style={{ fontStyle: 'italic', color: 'var(--accent)' }}
            >
              &amp;
            </span>
            <span
              className="font-black uppercase"
              style={{
                WebkitTextStroke: '1.5px var(--accent)',
                color: 'transparent',
                filter: 'drop-shadow(0 0 8px rgba(var(--accent-rgb),0.2))',
              }}
            >
              Animator
            </span>
          </h3>
        </div>
      </div>

      {/* ── Name — desktop only absolute block ── */}
      <div className="hero-name-container hidden md:flex absolute left-8 md:left-[3vw] z-20 flex-col items-start pl-4 md:pl-[1vw]
        md:top-1/2 md:-translate-y-1/2">
        {/* "Hi, my name is" tag */}
        <div className="hero-tag flex items-center gap-2 md:gap-[0.5vw] mb-4 md:mb-[1vw]">
          <span
            className="w-2 h-2 md:w-[0.6vw] md:h-[0.6vw] rounded-full"
            style={{
              background: 'var(--accent)',
              boxShadow: '0 0 8px var(--accent), 0 0 20px rgba(var(--accent-rgb),0.3)',
              animation: 'dot-pulse 2s ease-in-out infinite',
            }}
          />
          <span
            className="text-[10px] md:text-[0.7vw] tracking-[0.18em] text-zinc-500 uppercase"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Hi, my name is
          </span>
        </div>

        {/* Name */}
        <h1
          className="hero-name text-5xl md:text-[4.5vw] font-black leading-[0.92] tracking-tighter uppercase text-white m-0 flex flex-col"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <KineticTitle
            text="Srinivash"
            className="neon-text-subtle inline-block"
            style={{ color: 'var(--accent)' }}
            accent={true}
          />
          <KineticTitle
            text="CByadd"
            className="inline-block"
            accent={false}
          />
        </h1>
      </div>

      {/* Spacer for mobile absolute header */}
      <div className="w-full h-20 sm:h-24 md:hidden shrink-0 pointer-events-none" />

      {/* ── Main Layout (Centered Card only) ─────────────────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex-1 flex flex-col items-center justify-center md:mt-0 min-h-0 md:h-[100svh]">

        {/* Center — Portrait card */}
        <div className="hero-card relative z-10 flex justify-center w-full" style={{ perspective: '1200px' }}>
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="
              relative w-[70vw] sm:w-[35vw] md:w-[22vw] aspect-[11/14]
              rounded-[5vw] sm:rounded-[4vw] md:rounded-[1.5vw] overflow-hidden cursor-pointer
              flex items-center justify-center group transform-gpu
              corner-accents mt-20 sm:mt-0
            "
            style={{
              // border: '1px solid rgba(var(--accent-rgb),0.08)',
              background: 'rgba(9,9,11,0.6)',
              boxShadow: '0 30px 60px rgba(0,0,0,0.9), inset 0 1px 3px rgba(var(--accent-rgb),0.05), 0 0 40px rgba(var(--accent-rgb),0.03)',
            }}
          >
            {/* Glow blob */}
            <div
              ref={glowRef}
              aria-hidden="true"
              className="absolute -inset-8 opacity-30 pointer-events-none z-[1]"
              style={{
                background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.18) 0%, transparent 70%)',
                filter: 'blur(18px)',
              }}
            />

            {/* Scanline overlay on hover */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[3] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(var(--accent-rgb),0.02) 3px, rgba(var(--accent-rgb),0.02) 6px)',
              }}
            />

            {/* Edge glow on hover */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-[3] rounded-[inherit] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                boxShadow: 'inset 0 0 30px rgba(var(--accent-rgb),0.06), inset 0 0 60px rgba(var(--accent-rgb),0.03)',
              }}
            />

            {/* Avatar */}
            <img
              src={avatar}
              alt="Srinivash CByadd"
              className="
                w-full h-full object-cover object-top rounded-[inherit] z-[2]
                transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
                group-hover:scale-[1.04]
              "
            />
          </div>
        </div>
      </div>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <div className="hero-footer relative md:absolute md:bottom-[3vw] md:left-[3vw] md:right-[3vw] md:w-auto z-10 flex flex-col md:flex-row justify-between items-start md:items-end w-full mt-auto pt-4 md:pt-0 gap-2 md:gap-0"
        style={{ borderTop: '1px solid rgba(var(--accent-rgb),0.06)' }}
      >
        {/* Border line for desktop explicitly absolute if needed, or remove border on desktop since they want it clean */}

        {/* Status */}
        <div className="w-full flex flex-col md:block">
          {/* Mobile-only: name sits inline just above the status label */}
          <div className="md:hidden flex flex-col items-start mb-2">
            <div className="hero-tag flex items-center gap-2 mb-1">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: 'var(--accent)',
                  boxShadow: '0 0 8px var(--accent), 0 0 20px rgba(var(--accent-rgb),0.3)',
                  animation: 'dot-pulse 2s ease-in-out infinite',
                }}
              />
              <span
                className="text-[8px] tracking-[0.18em] text-zinc-500 uppercase"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Hi, my name is
              </span>
            </div>
            <h1
              className="hero-name text-4xl sm:text-5xl font-black leading-[0.92] tracking-tighter uppercase text-white m-0 flex flex-col"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <KineticTitle
                text="Srinivash"
                className="neon-text-subtle inline-block"
                style={{ color: 'var(--accent)' }}
                accent={true}
              />
              <KineticTitle
                text="CByadd"
                className="inline-block"
                accent={false}
              />
            </h1>
          </div>

          <span
            className="text-[9px] md:text-[0.7vw] tracking-[0.18em] text-zinc-500 uppercase block mb-1 md:mb-[0.5vw]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Current Status
          </span>
          <p className="text-sm sm:text-base md:text-[1.1vw] font-semibold text-white m-0 flex items-center gap-1.5 md:gap-[0.4vw]" style={{ fontFamily: 'var(--font-display)' }}>
            Available for{' '}
            <span className="neon-text-subtle" style={{ color: 'var(--accent)' }}>Projects</span>
          </p>
        </div>

        {/* CTA */}
        <div 
          onClick={() => window.open('https://wa.me/919443932288', '_blank')}
          className="flex items-center justify-start md:justify-end w-auto mt-2 md:mt-0 gap-3 md:gap-[1vw] cursor-pointer group md:mr-[6vw]"
        >
          <div className="text-left md:text-right">
            <span
              className="text-[9px] md:text-[0.7vw] tracking-[0.18em] text-zinc-500 uppercase block mb-0.5 md:mb-[0.5vw]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Get in touch
            </span>
            <p className="text-lg sm:text-xl md:text-[1.25vw] font-black tracking-wider text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
              Let's Talk
            </p>
          </div>

          <button
            aria-label="Let's talk"
            className="
              magnetic-btn w-9 h-9 sm:w-11 sm:h-11 md:w-[3vw] md:h-[3vw] rounded-full
              flex items-center justify-center border-none cursor-pointer
              transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
              group-hover:scale-110 group-hover:rotate-45
            "
            style={{
              background: 'transparent',
              border: '1.5px solid var(--accent)',
              color: 'var(--accent)',
              boxShadow: '0 0 0 rgba(var(--accent-rgb),0)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--accent)'
              e.currentTarget.style.color = '#000'
              e.currentTarget.style.boxShadow = '0 0 20px rgba(var(--accent-rgb),0.4), 0 0 40px rgba(var(--accent-rgb),0.15)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color = 'var(--accent)'
              e.currentTarget.style.boxShadow = '0 0 0 rgba(var(--accent-rgb),0)'
            }}
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 md:w-[1.2vw] md:h-[1.2vw]" stroke="currentColor" strokeWidth="2.5" fill="none">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </button>
        </div>
      </div>

      {/* ── Vertical ribbon ─────────────────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute right-14 bottom-20 md:right-[2vw] md:bottom-[6vw] origin-right rotate-90 pointer-events-none z-10 text-[20px] md:text-[1.4vw] font-semibold tracking-[0.35em] uppercase whitespace-nowrap items-center"
        style={{ fontFamily: 'var(--font-mono)' }}
      >
        <span
          style={{
            boxShadow: '0 0 10px var(--accent)',
            background: 'var(--accent)',
          }}
          className="w-36 h-[1px] opacity-30"
        />
        <span
          className="border-t pt-0.5 text-white"
          style={{ borderColor: 'var(--accent)' }}
        >
          Design{' '}
          <span style={{ textShadow: '0 0 8px var(--accent)', color: 'var(--accent)' }} className="mx-1.5 inline-block align-middle">•</span>{' '}
          Build{' '}
          <span style={{ textShadow: '0 0 8px var(--accent)', color: 'var(--accent)' }} className="mx-1.5 inline-block align-middle">•</span>{' '}
          Deploy
        </span>
        <span
          style={{
            boxShadow: '0 0 10px var(--accent)',
            background: 'var(--accent)',
          }}
          className="w-36 h-[1px] opacity-30"
        />
      </div>
    </section>
  )
}