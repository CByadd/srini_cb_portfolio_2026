import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Send, Mail, User, MessageSquare, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'

const contactLinks = [
  { label: 'Email', value: 'srinnivassh@gmail.com', href: 'mailto:srinnivassh@gmail.com' },
  { label: 'GitHub', value: 'github.com/CByadd', href: 'https://github.com/CByadd' },
  { label: 'LinkedIn', value: 'linkedin.com/in/srini-vash-33b6a5316', href: 'https://www.linkedin.com/in/srini-vash-33b6a5316' },
  { label: 'Whatsapp', value: '+91 9443932288', href: 'https://wa.me/9443932288' },
  { label: 'Instagram', value: '@srinivash_cb', href: 'https://www.instagram.com/srinivash_cb' },
]

export default function Contact() {
  const sectionRef = useRef(null)
  const formRef = useRef(null)
  const [focused, setFocused] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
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
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const inputStyle = (fieldName) => ({
    background: focused === fieldName ? 'rgba(17, 17, 19, 0.8)' : 'rgba(17, 17, 19, 0.5)',
    border: `1px solid ${focused === fieldName ? `rgba(${ACCENT_RGB}, 0.2)` : 'rgba(255,255,255,0.04)'}`,
    boxShadow: focused === fieldName ? `0 0 20px rgba(${ACCENT_RGB}, 0.05), inset 0 0 20px rgba(${ACCENT_RGB}, 0.02)` : 'none',
    transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
    outline: 'none',
    color: '#fff',
    fontFamily: 'var(--font-display)',
  })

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
        {/* Form */}
        <div className="contact-form-container lg:col-span-3">
          <form
            ref={formRef}
            className="rounded-[28px] p-8 md:p-12 glass-card"
            onSubmit={(e) => e.preventDefault()}
          >
            {/* Holographic shimmer on form */}
            <div
              className="absolute inset-0 rounded-[28px] pointer-events-none opacity-30"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(var(--accent-rgb),0.02) 45%, rgba(var(--accent-bright-rgb),0.02) 50%, transparent 55%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 4s ease-in-out infinite',
              }}
            />

            <div className="relative z-10 flex flex-col gap-6">
              {/* Name */}
              <div>
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase block mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                  Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full pl-11 pr-4 py-4 rounded-xl text-sm placeholder-zinc-600"
                    style={inputStyle('name')}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase block mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full pl-11 pr-4 py-4 rounded-xl text-sm placeholder-zinc-600"
                    style={inputStyle('email')}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="text-[10px] tracking-widest text-zinc-500 uppercase block mb-2" style={{ fontFamily: 'var(--font-mono)' }}>
                  Message
                </label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-zinc-600 pointer-events-none" />
                  <textarea
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full pl-11 pr-4 py-4 rounded-xl text-sm placeholder-zinc-600 resize-none"
                    style={inputStyle('message')}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="magnetic-btn group flex items-center justify-center gap-3 w-full py-4 rounded-xl text-sm font-bold uppercase tracking-wider cursor-pointer transition-all duration-500"
                style={{
                  fontFamily: 'var(--font-display)',
                  background: ACCENT,
                  color: '#000',
                  border: 'none',
                  boxShadow: `0 0 20px rgba(${ACCENT_RGB}, 0.2), 0 0 40px rgba(${ACCENT_RGB}, 0.05)`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 30px rgba(${ACCENT_RGB}, 0.4), 0 0 60px rgba(${ACCENT_RGB}, 0.15)`
                  e.currentTarget.style.transform = 'scale(1.02)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 20px rgba(${ACCENT_RGB}, 0.2), 0 0 40px rgba(${ACCENT_RGB}, 0.05)`
                  e.currentTarget.style.transform = 'scale(1)'
                }}
              >
                <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                Send Message
              </button>
            </div>
          </form>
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

              <div>
                <span className="text-[9px] tracking-widest text-zinc-600 uppercase block mb-1" style={{ fontFamily: 'var(--font-mono)' }}>
                  {link.label}
                </span>
                <span className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors duration-300" style={{ fontFamily: 'var(--font-display)' }}>
                  {link.value}
                </span>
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
