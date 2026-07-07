import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react'
import ConnectNetwork from './ConnectNetwork'
import Signature from './Signature'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'

const GithubIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const InstagramIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

const contactLinks = [
  { label: 'Email', value: 'srinnivassh@gmail.com', href: 'mailto:srinnivassh@gmail.com', icon: Mail },
  { label: 'GitHub', value: 'github.com/CByadd', href: 'https://github.com/CByadd', icon: GithubIcon },
  { label: 'LinkedIn', value: 'linkedin.com/in/srini-vash-33b6a5316', href: 'https://www.linkedin.com/in/srini-vash-33b6a5316', icon: LinkedinIcon },
  { label: 'Whatsapp', value: '+91 9443932288', href: 'https://wa.me/9443932288', icon: MessageCircle },
  { label: 'Instagram', value: '@srinivash_cb', href: 'https://www.instagram.com/srinivash_cb', icon: InstagramIcon },
]

export default function Contact() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ── DESKTOP ───────────────────────────────────────────────────────── */
      mm.add('(min-width: 768px)', () => {
        gsap.from('.contact-header', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: 'power3.out',
        })

        gsap.from('.contact-form-container', {
          scrollTrigger: {
            trigger: '.contact-form-container',
            start: 'top 85%',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
          delay: 0.2,
        })

        gsap.from('.contact-links', {
          scrollTrigger: {
            trigger: '.contact-links',
            start: 'top 85%',
          },
          opacity: 0,
          y: 60,
          duration: 1,
          ease: 'power3.out',
          delay: 0.3,
        })
      })

      /* ── MOBILE ────────────────────────────────────────────────────────── */
      mm.add('(max-width: 767px)', () => {
        // Header
        gsap.set('.contact-header', { opacity: 0, y: 40 })
        gsap.to('.contact-header', {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-header',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })

        // Animation / form container
        gsap.set('.contact-form-container', { opacity: 0, y: 50 })
        gsap.to('.contact-form-container', {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-form-container',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })

        // Contact links
        gsap.set('.contact-links', { opacity: 0, y: 50 })
        gsap.to('.contact-links', {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          delay: 0.1,
          scrollTrigger: {
            trigger: '.contact-links',
            start: 'top 90%',
            toggleActions: 'play none none none',
            once: true,
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-transparent py-24 md:py-32 px-8 md:px-12 overflow-hidden select-none"
      style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
          style={{
            background: `radial-gradient(ellipse, rgba(${ACCENT_RGB}, 0.03) 0%, transparent 70%)`,
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Header */}
      <div className="contact-header relative z-10 w-full max-w-7xl mx-auto mb-20 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: ACCENT,
              boxShadow: `0 0 8px ${ACCENT}, 0 0 20px rgba(${ACCENT_RGB}, 0.3)`,
              animation: 'dot-pulse 2s ease-in-out infinite',
            }}
          />
          <span className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
            08 / Get In Touch
          </span>
        </div>
        <h2 className="text-4xl md:text-[64px] font-black leading-none tracking-tight uppercase text-white m-0 mb-4" style={{ fontFamily: 'var(--font-display)' }}>
          Let's <span className="neon-text-subtle" style={{ color: ACCENT }}>Connect</span>
        </h2>
        <p className="max-w-xl mx-auto text-zinc-400 font-light text-base leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>
          Ready to build something extraordinary? Let's discuss your vision and create a premium digital experience together.
        </p>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Animation */}
        <div className="contact-form-container lg:col-span-3">
          <div className="rounded-[28px] p-8 md:p-12 bg-black border border-white/5 h-full min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden group">
            {/* Holographic shimmer */}
            <div
              className="absolute inset-0 rounded-[28px] pointer-events-none opacity-30 z-0"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(var(--accent-rgb),0.02) 45%, rgba(var(--accent-bright-rgb),0.02) 50%, transparent 55%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 4s ease-in-out infinite',
              }}
            />
            
            {/* Subtle glow behind animation */}
            <div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] h-[250px] rounded-full z-0 pointer-events-none transition-all duration-700 opacity-50 group-hover:opacity-100 group-hover:scale-110"
              style={{
                background: `radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%)`,
                filter: 'blur(30px)',
              }}
            />

            <div className="absolute inset-0 w-full h-full">
              <ConnectNetwork />
            </div>

            {/* The animated signature */}
            <div className="relative z-10 w-full flex items-center justify-center">
              <Signature />
            </div>
            
            <p className="absolute bottom-6 z-10 text-zinc-500 font-mono text-[10px] tracking-widest uppercase opacity-50 group-hover:opacity-100 transition-opacity duration-500">
              System Online
            </p>
          </div>
        </div>

        {/* Contact Links */}
        <div className="contact-links lg:col-span-2 flex flex-col gap-4">
          <p className="text-[10px] tracking-widest text-zinc-500 uppercase mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
            Direct Links
          </p>

          {contactLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between rounded-[16px] p-5 glass-card corner-accents transition-all duration-500 no-underline"
            >
              {/* Top edge glow */}
              <div
                className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(${ACCENT_RGB}, 0.3), transparent)`,
                }}
              />

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-white/10 group-hover:border-white/10 transition-all duration-300">
                  <link.icon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] tracking-widest text-zinc-600 uppercase block mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
                    {link.label}
                  </span>
                  <span className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors duration-300" style={{ fontFamily: 'var(--font-display)' }}>
                    {link.value}
                  </span>
                </div>
              </div>

              <ArrowUpRight
                className="w-4 h-4 text-zinc-600 group-hover:text-white transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'inherit' }}
              />
            </a>
          ))}

          {/* Availability badge */}
          <div
            className="mt-4 rounded-[16px] p-5 text-center"
            style={{
              background: `rgba(${ACCENT_RGB}, 0.04)`,
              border: `1px solid rgba(${ACCENT_RGB}, 0.08)`,
            }}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: ACCENT,
                  boxShadow: `0 0 6px ${ACCENT}`,
                  animation: 'dot-pulse 2s ease-in-out infinite',
                }}
              />
              <span className="text-[10px] tracking-widest text-zinc-500 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>
                Status
              </span>
            </div>
            <p className="text-sm font-bold text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
              Available for <span style={{ color: ACCENT }}>Projects</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
