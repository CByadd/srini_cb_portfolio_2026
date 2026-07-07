import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Quote, Star } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'
const CYAN = '#ff3366'
const CYAN_RGB = '255, 51, 102'

const testimonials = [
  {
    name: 'Alex Chen',
    role: 'CTO, NovaTech Labs',
    text: 'Exceptional attention to detail and a deep understanding of interactive design. The animations and transitions elevated our platform to a completely new level of polish.',
    rating: 5,
    accent: ACCENT,
    accentRgb: ACCENT_RGB,
  },
  {
    name: 'Sara Mitchell',
    role: 'Product Lead, PixelForge',
    text: 'Working with this caliber of frontend engineering is rare. Every interaction, every transition, every pixel felt intentional and premium. Truly award-worthy work.',
    rating: 5,
    accent: CYAN,
    accentRgb: CYAN_RGB,
  },
  {
    name: 'James Park',
    role: 'Founder, CloudSync',
    text: 'Delivered a complete platform rebuild ahead of schedule with incredible performance optimizations. The codebase is clean, scalable, and beautifully structured.',
    rating: 5,
    accent: ACCENT,
    accentRgb: ACCENT_RGB,
  },
  {
    name: 'Luna Rivera',
    role: 'Design Director, StartupGrid',
    text: 'The perfect bridge between design and engineering. Translated complex Figma prototypes into pixel-perfect, interactive experiences with fluid motion and depth.',
    rating: 5,
    accent: CYAN,
    accentRgb: CYAN_RGB,
  },
]

export default function Testimonials() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ── DESKTOP ───────────────────────────────────────────────────────── */
      mm.add('(min-width: 768px)', () => {
        gsap.from('.test-header', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
        })

        cardsRef.current.forEach((card, i) => {
          if (!card) return
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
            opacity: 0,
            y: 50,
            scale: 0.97,
            duration: 0.8,
            delay: i * 0.12,
            ease: 'power3.out',
          })
        })
      })

      /* ── MOBILE ────────────────────────────────────────────────────────── */
      mm.add('(max-width: 767px)', () => {
        // Header
        gsap.set('.test-header', { opacity: 0, y: 40 })
        gsap.to('.test-header', {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.test-header',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })

        // Cards: individual triggers, no accumulated delay
        cardsRef.current.forEach((card) => {
          if (!card) return
          gsap.set(card, { opacity: 0, y: 55, scale: 0.96 })
          gsap.to(card, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative bg-transparent py-24 md:py-32 px-8 md:px-12 overflow-hidden select-none"
      style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
    >
      {/* Header */}
      <div className="test-header relative z-10 w-full max-w-7xl mx-auto mb-20">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: ACCENT,
              boxShadow: `0 0 8px ${ACCENT}, 0 0 20px rgba(${ACCENT_RGB}, 0.3)`,
              animation: 'dot-pulse 2s ease-in-out infinite',
            }}
          />
          <span className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            07 / Client Voices
          </span>
        </div>
        <h2 className="text-4xl md:text-[56px] font-black leading-none tracking-tight uppercase text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
          Testimo<span className="neon-text-subtle" style={{ color: ACCENT }}>nials</span>
        </h2>
      </div>

      {/* Testimonials Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            ref={el => cardsRef.current[i] = el}
            className="group relative rounded-[24px] p-8 md:p-10 glass-card corner-accents cursor-default transition-all duration-500 flex flex-col"
          >
            {/* Top edge glow */}
            <div
              className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background: `linear-gradient(90deg, transparent, rgba(${t.accentRgb}, 0.3), transparent)`,
                boxShadow: `0 0 8px rgba(${t.accentRgb}, 0.12)`,
              }}
            />

            {/* Quote icon */}
            <div className="flex items-start justify-between mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{
                  background: `rgba(${t.accentRgb}, 0.06)`,
                  border: `1px solid rgba(${t.accentRgb}, 0.1)`,
                  color: t.accent,
                }}
              >
                <Quote className="w-4 h-4 stroke-[2]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    className="w-3.5 h-3.5"
                    style={{ color: t.accent, fill: t.accent }}
                  />
                ))}
              </div>
            </div>

            {/* Quote text */}
            <p className="text-base text-zinc-300 font-light leading-relaxed mb-8 flex-1">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="pt-6 flex items-center gap-4" style={{ borderTop: `1px solid rgba(${t.accentRgb}, 0.05)` }}>
              {/* Avatar placeholder */}
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  background: `rgba(${t.accentRgb}, 0.08)`,
                  border: `1px solid rgba(${t.accentRgb}, 0.12)`,
                  color: t.accent,
                  fontFamily: 'var(--font-display)',
                }}
              >
                {t.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-bold text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
                  {t.name}
                </p>
                <p className="text-[10px] tracking-wider text-zinc-500 uppercase m-0" style={{ fontFamily: 'var(--font-mono)' }}>
                  {t.role}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
