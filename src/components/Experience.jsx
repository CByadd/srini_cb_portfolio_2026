import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'
const CYAN = '#ff3366'
const CYAN_RGB = '255, 51, 102'

import portfolioData from '../data/portfolioData.json'

const experiences = portfolioData.experiences.map(exp => ({
  ...exp,
  accent: exp.colorType === 'accent' ? ACCENT : CYAN,
  accentRgb: exp.colorType === 'accent' ? ACCENT_RGB : CYAN_RGB,
}))

export default function Experience() {
  const sectionRef = useRef(null)
  const timelineRef = useRef(null)
  const cardsRef = useRef([])
  const dotsRef = useRef([])
  const beamRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ── DESKTOP ───────────────────────────────────────────────────────── */
      mm.add('(min-width: 768px)', () => {

        // Header
        gsap.from('.exp-header', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
        })

        // Timeline beam grows
        if (beamRef.current) {
          gsap.fromTo(beamRef.current,
            { height: '0%' },
            {
              height: '100%',
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 70%',
                end: 'bottom 30%',
                scrub: 1,
              },
              ease: 'none',
            }
          )
        }

        // Cards stagger (alternating sides)
        cardsRef.current.forEach((card, i) => {
          if (!card) return
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
            opacity: 0,
            x: i % 2 === 0 ? -50 : 50,
            y: 30,
            duration: 0.9,
            ease: 'power3.out',
          })
        })

        // Timeline dots pulse
        dotsRef.current.forEach((dot, i) => {
          if (!dot) return
          gsap.from(dot, {
            scrollTrigger: {
              trigger: dot,
              start: 'top 85%',
            },
            scale: 0,
            opacity: 0,
            duration: 0.5,
            delay: i * 0.15,
            ease: 'back.out(2)',
          })
        })
      })

      /* ── MOBILE ────────────────────────────────────────────────────────── */
      mm.add('(max-width: 767px)', () => {

        // Header
        gsap.set('.exp-header', { opacity: 0, y: 40 })
        gsap.to('.exp-header', {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.exp-header',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })

        // Beam grows as user scrolls the timeline (scrub is fine — it's just height)
        if (beamRef.current) {
          gsap.fromTo(beamRef.current,
            { height: '0%' },
            {
              height: '100%',
              ease: 'none',
              scrollTrigger: {
                trigger: timelineRef.current,
                start: 'top 80%',
                end: 'bottom 20%',
                scrub: 1,
              },
            }
          )
        }

        // Cards: fade in from left (single-column on mobile)
        cardsRef.current.forEach((card) => {
          if (!card) return
          gsap.set(card, { opacity: 0, x: -40, y: 20 })
          gsap.to(card, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          })
        })

        // Dots: spring pop-in
        dotsRef.current.forEach((dot) => {
          if (!dot) return
          gsap.set(dot, { scale: 0, opacity: 0 })
          gsap.to(dot, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: dot,
              start: 'top 92%',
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
      id="experience"
      className="relative bg-transparent py-24 md:py-32 px-8 md:px-12 overflow-hidden select-none"
      style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
    >
      {/* Header */}
      <div className="exp-header reveal relative z-10 w-full max-w-7xl mx-auto mb-20">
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
            05 / Career Path
          </span>
        </div>
        <h2 className="text-4xl md:text-[56px] font-black leading-none tracking-tight uppercase text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
          Experi<span className="neon-text-subtle" style={{ color: ACCENT }}>ence</span>
        </h2>
      </div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Vertical beam */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] md:-translate-x-[0.5px]" style={{ background: `rgba(${ACCENT_RGB}, 0.06)` }}>
          <div
            ref={beamRef}
            className="absolute top-0 left-0 w-full"
            style={{
              height: '0%',
              background: `linear-gradient(180deg, ${ACCENT}, rgba(${CYAN_RGB}, 0.5), transparent)`,
              boxShadow: `0 0 10px rgba(${ACCENT_RGB}, 0.2)`,
            }}
          />
        </div>

        {/* Experience entries */}
        <div className="flex flex-col gap-16 md:gap-20">
          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0
            return (
              <div
                key={i}
                className={`reveal relative flex flex-col md:flex-row items-start gap-8 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-8 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center"
                  style={{ top: '24px' }}
                >
                  <div
                    ref={el => dotsRef.current[i] = el}
                    className="w-4 h-4 rounded-full"
                    style={{
                      background: exp.accent,
                      boxShadow: `0 0 8px ${exp.accent}, 0 0 20px rgba(${exp.accentRgb}, 0.3), 0 0 40px rgba(${exp.accentRgb}, 0.1)`,
                    }}
                  />
                </div>

                {/* Year label — positioned on the opposite side */}
                <div className={`hidden md:block md:w-1/2 ${isLeft ? 'text-right pr-16' : 'text-left pl-16'}`}>
                  <span
                    className="text-sm tracking-widest text-zinc-500 uppercase"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {exp.year}
                  </span>
                </div>

                {/* Card */}
                <div className={`ml-20 md:ml-0 md:w-1/2 ${isLeft ? 'md:pl-16' : 'md:pr-16'}`}>
                  <div
                    ref={el => cardsRef.current[i] = el}
                    className="group relative rounded-[20px] p-7 md:p-9 glass-card corner-accents cursor-pointer transition-all duration-500"
                  >
                    {/* Mobile year */}
                    <span
                      className="md:hidden text-[10px] tracking-widest text-zinc-500 uppercase block mb-3"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {exp.year}
                    </span>

                    {/* Top edge glow */}
                    <div
                      className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${exp.accent}40, transparent)`,
                        boxShadow: `0 0 8px ${exp.accent}15`,
                      }}
                    />

                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{
                          background: `rgba(${exp.accentRgb}, 0.06)`,
                          border: `1px solid rgba(${exp.accentRgb}, 0.12)`,
                          color: exp.accent,
                        }}
                      >
                        <Briefcase className="w-4.5 h-4.5 stroke-[1.8]" />
                      </div>
                      <span className="text-[10px] tracking-widest" style={{ fontFamily: 'var(--font-mono)', color: exp.accent }}>
                        0{i + 1}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-black uppercase text-white tracking-wide mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                      {exp.title}
                    </h3>
                    <p className="text-xs tracking-wider uppercase mb-4" style={{ fontFamily: 'var(--font-mono)', color: exp.accent }}>
                      {exp.company}
                    </p>
                    <p className="text-sm text-zinc-400 font-light leading-relaxed mb-5">
                      {exp.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded-md text-[9px] tracking-wider text-zinc-500 transition-all duration-300 group-hover:text-zinc-300"
                          style={{
                            fontFamily: 'var(--font-mono)',
                            background: `rgba(${exp.accentRgb}, 0.04)`,
                            border: `1px solid rgba(${exp.accentRgb}, 0.06)`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
