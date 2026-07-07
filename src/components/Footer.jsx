import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Globe, Link, MessageCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
  { label: '2024 Portfolio', href: 'https://srini-cb-portfolio-2024.vercel.app' },
]

const socialLinks = [
  { icon: Globe, href: 'https://github.com/srinivash', label: 'GitHub' },
  { icon: Link, href: 'https://linkedin.com/in/srinivash', label: 'LinkedIn' },
  { icon: MessageCircle, href: 'https://twitter.com/srinivash_dev', label: 'Twitter' },
]

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ── DESKTOP ───────────────────────────────────────────────────────── */
      mm.add('(min-width: 768px)', () => {
        gsap.from('.footer-content', {
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power3.out',
        })
      })

      /* ── MOBILE ────────────────────────────────────────────────────────── */
      mm.add('(max-width: 767px)', () => {
        gsap.set('.footer-content', { opacity: 0, y: 30 })
        gsap.to('.footer-content', {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      })
    }, footerRef)

    return () => ctx.revert()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      className="relative bg-transparent pt-16 pb-8 px-8 md:px-12 overflow-hidden select-none"
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-[10%] right-[10%] h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB}, 0.2), transparent)`,
          boxShadow: `0 0 15px rgba(${ACCENT_RGB}, 0.08)`,
        }}
      />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] pointer-events-none" aria-hidden="true">
        <div
          className="w-full h-full rounded-full"
          style={{
            background: `radial-gradient(ellipse, rgba(${ACCENT_RGB}, 0.03) 0%, transparent 70%)`,
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="footer-content relative z-10 w-full max-w-7xl mx-auto">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Logo & tagline */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-4">
             <img src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1779979756/tas0rjthvcud4zyj8mwj.png" alt="logo" className="w-12 h-12" />
              <span className="text-xl font-black uppercase tracking-wider text-white" style={{ fontFamily: 'var(--font-display)' }}>
                CB Portfolio
              </span>
            </div>
            <p className="text-sm text-zinc-500 font-light leading-relaxed max-w-sm">
              Crafting premium digital experiences at the intersection of engineering precision and cinematic design.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase mb-4" style={{ fontFamily: 'var(--font-mono)' }}>
              Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="text-sm text-zinc-500 no-underline transition-colors duration-300 hover:text-white py-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Social + scroll to top */}
          <div className="md:col-span-4 flex flex-col items-start md:items-end gap-6">
            <div>
              <h4 className="text-[10px] tracking-widest text-zinc-500 uppercase mb-4 md:text-right" style={{ fontFamily: 'var(--font-mono)' }}>
                Connect
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((social, i) => {
                  const Icon = social.icon
                  return (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="group w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-400 no-underline"
                      style={{
                        background: `rgba(${ACCENT_RGB}, 0.04)`,
                        border: `1px solid rgba(${ACCENT_RGB}, 0.08)`,
                        color: 'rgba(255,255,255,0.4)',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = `rgba(${ACCENT_RGB}, 0.25)`
                        e.currentTarget.style.color = ACCENT
                        e.currentTarget.style.boxShadow = `0 0 12px rgba(${ACCENT_RGB}, 0.1)`
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = `rgba(${ACCENT_RGB}, 0.08)`
                        e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                        e.currentTarget.style.boxShadow = 'none'
                      }}
                    >
                      <Icon className="w-4 h-4 stroke-[1.8]" />
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              className="magnetic-btn group flex items-center gap-2 cursor-pointer transition-all duration-400 bg-transparent"
              style={{
                border: `1px solid rgba(${ACCENT_RGB}, 0.1)`,
                borderRadius: '12px',
                padding: '8px 16px',
                color: 'rgba(255,255,255,0.5)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = `rgba(${ACCENT_RGB}, 0.25)`
                e.currentTarget.style.color = ACCENT
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = `rgba(${ACCENT_RGB}, 0.1)`
                e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
              }}
            >
              <span className="text-[10px] tracking-widest uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
                Back to top
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 -rotate-45 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6"
          style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
        >
          <span className="text-[10px] tracking-widest text-zinc-600 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            © 2026 Srinivash CByadd — All rights reserved
          </span>
          <span className="text-[10px] tracking-widest text-zinc-600 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            Designed & Built with precision
          </span>
        </div>
      </div>

      {/* Background grid noise effect */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.015]"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(rgba(${ACCENT_RGB}, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(${ACCENT_RGB}, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </footer>
  )
}
