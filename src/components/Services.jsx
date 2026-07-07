import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, Palette, Rocket, Monitor, Smartphone, Sparkles,
  LayoutDashboard,
  Cpu,
  Bot} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c'
const ACCENT_RGB = '255, 0, 60'
const CYAN = '#ff3366'
const CYAN_RGB = '255, 51, 102'

function ServiceArtCanvas({ type, accentRgb }) {
  const canvasRef = useRef(null)
  
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let mouse = { x: -1000, y: -1000, active: false }
    
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = 140
    }
    resizeCanvas()
    
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      mouse.active = true
    }
    
    const handleMouseLeave = () => {
      mouse.x = -1000
      mouse.y = -1000
      mouse.active = false
    }
    
    const parentCard = canvas.closest('.group')
    if (parentCard) {
      parentCard.addEventListener('mousemove', handleMouseMove)
      parentCard.addEventListener('mouseleave', handleMouseLeave)
    }
    
    const particles = []
    const particleCount = 20
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * 300,
        y: Math.random() * 140,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      })
    }
    
    let time = 0
    const draw = () => {
      if (!canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.015
      
      ctx.strokeStyle = `rgba(${accentRgb}, 0.015)`
      ctx.lineWidth = 1
      const gridSize = 16
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }
      
      ctx.strokeStyle = `rgba(${accentRgb}, 0.15)`
      ctx.fillStyle = `rgba(${accentRgb}, 0.7)`
      
      if (type === '01') {
        particles.forEach((p) => {
          const angle = Math.sin(p.x * 0.01 + time) * Math.cos(p.y * 0.01 + time) * Math.PI * 2
          p.vx += Math.cos(angle) * 0.04
          p.vy += Math.sin(angle) * 0.04
          
          const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
          if (speed > 0.8) {
            p.vx = (p.vx / speed) * 0.8
            p.vy = (p.vy / speed) * 0.8
          }
          
          p.x += p.vx
          p.y += p.vy
          
          if (p.x < 0) p.x = canvas.width
          if (p.x > canvas.width) p.x = 0
          if (p.y < 0) p.y = canvas.height
          if (p.y > canvas.height) p.y = 0
          
          if (mouse.active) {
            const dx = p.x - mouse.x
            const dy = p.y - mouse.y
            const dist = Math.sqrt(dx*dx + dy*dy)
            if (dist < 45) {
              const force = (45 - dist) / 45
              p.x += (dx / dist) * force * 3
              p.y += (dy / dist) * force * 3
            }
          }
          
          ctx.beginPath()
          ctx.arc(p.x, p.y, 1.2, 0, Math.PI * 2)
          ctx.fill()
        })
        
        ctx.strokeStyle = `rgba(${accentRgb}, 0.04)`
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x
            const dy = particles[i].y - particles[j].y
            const dist = Math.sqrt(dx*dx + dy*dy)
            if (dist < 40) {
              ctx.beginPath()
              ctx.moveTo(particles[i].x, particles[i].y)
              ctx.lineTo(particles[j].x, particles[j].y)
              ctx.stroke()
            }
          }
        }
      } 
      else if (type === '02') {
        ctx.beginPath()
        ctx.lineWidth = 1.2
        ctx.strokeStyle = `rgba(${accentRgb}, 0.25)`
        for (let x = 0; x < canvas.width; x += 4) {
          const y = canvas.height / 2 + Math.sin(x * 0.025 + time * 2) * Math.cos(x * 0.008 + time) * 28
          let offset = 0
          if (mouse.active) {
            const dx = x - mouse.x
            const dist = Math.abs(dx)
            if (dist < 50) {
              const force = (50 - dist) / 50
              offset = Math.sin(time * 6 + x * 0.1) * force * 12
            }
          }
          if (x === 0) ctx.moveTo(x, y + offset)
          else ctx.lineTo(x, y + offset)
        }
        ctx.stroke()
      } 
      else if (type === '03') {
        ctx.lineWidth = 1
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        for (let r = 12; r < 60; r += 12) {
          ctx.strokeStyle = `rgba(${accentRgb}, ${0.25 - (r / 300)})`
          ctx.beginPath()
          for (let a = 0; a < Math.PI * 2; a += 0.15) {
            const noise = Math.sin(a * 4 + time * 1.5) * 3
            let radius = r + noise
            const px = centerX + Math.cos(a) * radius
            const py = centerY + Math.sin(a) * radius
            let dx = px - mouse.x
            let dy = py - mouse.y
            let dist = Math.sqrt(dx*dx + dy*dy)
            if (dist < 35 && mouse.active) {
              const force = (35 - dist) / 35
              radius -= force * 6
            }
            const finalX = centerX + Math.cos(a) * radius
            const finalY = centerY + Math.sin(a) * radius
            if (a === 0) ctx.moveTo(finalX, finalY)
            else ctx.lineTo(finalX, finalY)
          }
          ctx.closePath()
          ctx.stroke()
        }
      } 
      else if (type === '04') {
        const size = 50
        const cx = canvas.width / 2
        const cy = canvas.height / 2
        ctx.strokeStyle = `rgba(${accentRgb}, 0.15)`
        ctx.lineWidth = 1
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(time * 0.4)
        ctx.strokeRect(-size/2, -size/2, size, size)
        ctx.strokeStyle = `rgba(${accentRgb}, 0.06)`
        ctx.strokeRect(-size/1.4, -size/1.4, size*1.4, size*1.4)
        ctx.restore()
      } 
      else if (type === '05') {
        const nodes = [
          { x: canvas.width * 0.25, y: canvas.height * 0.5 },
          { x: canvas.width * 0.45, y: canvas.height * 0.3 },
          { x: canvas.width * 0.45, y: canvas.height * 0.7 },
          { x: canvas.width * 0.65, y: canvas.height * 0.5 },
        ]
        nodes.forEach(n => {
          const dx = n.x - mouse.x
          const dy = n.y - mouse.y
          const dist = Math.sqrt(dx*dx + dy*dy)
          if (dist < 40 && mouse.active) {
            const force = (40 - dist) / 40
            n.x += (dx / dist) * force * 5
            n.y += (dy / dist) * force * 5
          }
        })
        ctx.strokeStyle = `rgba(${accentRgb}, 0.15)`
        ctx.beginPath()
        ctx.moveTo(nodes[0].x, nodes[0].y)
        ctx.lineTo(nodes[1].x, nodes[1].y)
        ctx.lineTo(nodes[3].x, nodes[3].y)
        ctx.lineTo(nodes[2].x, nodes[2].y)
        ctx.closePath()
        ctx.stroke()
        nodes.forEach(n => {
          ctx.beginPath()
          ctx.arc(n.x, n.y, 3, 0, Math.PI * 2)
          ctx.fill()
        })
      } 
      else {
        particles.slice(0, 12).forEach((p, idx) => {
          p.y += 0.8
          if (p.y > canvas.height) {
            p.y = 0
            p.x = Math.random() * canvas.width
          }
          if (mouse.active) {
            const dx = p.x - mouse.x
            if (Math.abs(dx) < 25) {
              p.x += dx > 0 ? 1 : -1
            }
          }
          ctx.fillStyle = `rgba(${accentRgb}, 0.25)`
          ctx.font = '6px monospace'
          ctx.fillText(idx % 2 === 0 ? '1' : '0', p.x, p.y)
        })
      }
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'
      ctx.font = '5px monospace'
      ctx.fillText(`SYS.LN // [t = ${time.toFixed(1)}s]`, 10, canvas.height - 10)
      
      animationFrameId = requestAnimationFrame(draw)
    }
    draw()
    
    return () => {
      cancelAnimationFrame(animationFrameId)
      if (parentCard) {
        parentCard.removeEventListener('mousemove', handleMouseMove)
        parentCard.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [type, accentRgb])
  
  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-[140px] pointer-events-none rounded-t-[24px] z-0"
    />
  )
}

const services = [
  {
    num: '01',
    icon: Monitor,
    title: 'Full-Stack Development',
    desc: 'Building fast, scalable, and production-ready web applications with modern technologies, clean architecture, and exceptional user experiences.',
    features: [
      'React / Next.js',
      'Node.js',
      'MongoDB / PostgreSQL',
      'Authentication',
    ],
    accent: ACCENT,
    accentRgb: ACCENT_RGB,
  },
  {
    num: '02',
    icon: LayoutDashboard,
    title: 'Modern SaaS Applications',
    desc: 'Designing and developing scalable SaaS platforms with intuitive dashboards, secure authentication, and enterprise-grade functionality.',
    features: [
      'Admin Dashboards',
      'CMS Development',
      'Role-Based Access',
      'Cloud Deployment',
    ],
    accent: CYAN,
    accentRgb: CYAN_RGB,
  },
  {
    num: '03',
    icon: Cpu,
    title: 'Platform Engineering',
    desc: 'Engineering robust digital platforms that connect APIs, automate workflows, and deliver reliable, scalable business solutions.',
    features: [
      'System Architecture',
      'API Integration',
      'Workflow Automation',
      'Real-Time Systems',
    ],
    accent: ACCENT,
    accentRgb: ACCENT_RGB,
  },
  {
    num: '04',
    icon: Smartphone,
    title: 'Mobile Applications',
    desc: 'Developing responsive, cross-platform mobile applications with native-like performance and seamless user experiences.',
    features: [
      'React Native',
      'Android',
      'PWA',
      'Firebase',
    ],
    accent: CYAN,
    accentRgb: CYAN_RGB,
  },
  {
    num: '05',
    icon: Sparkles,
    title: 'Interactive Experiences',
    desc: 'Crafting immersive digital experiences with fluid animations, smooth interactions, and visually engaging interfaces.',
    features: [
      'GSAP',
      'Framer Motion',
      'Three.js',
      'Micro-Interactions',
    ],
    accent: ACCENT,
    accentRgb: ACCENT_RGB,
  },
  {
    num: '06',
    icon: Bot,
    title: 'AI Integration',
    desc: 'Integrating AI capabilities into modern applications to automate workflows, enhance user experiences, and improve productivity.',
    features: [
      'LLM Integration',
      'AI Workflows',
      'Automation',
      'Custom AI Solutions',
    ],
    accent: CYAN,
    accentRgb: CYAN_RGB,
  },
];

export default function Services() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      /* ── DESKTOP: staggered card reveal ─────────────────────────────── */
      mm.add('(min-width: 768px)', () => {
        gsap.from('.services-header', {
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
            delay: i * 0.1,
            ease: 'power3.out',
          })
        })
      })

      /* ── MOBILE: per-card scroll-triggered reveal ────────────────────── */
      mm.add('(max-width: 767px)', () => {
        // Header: slide up + fade in
        gsap.fromTo(
          '.services-header',
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.services-header',
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )

        // Each card: individual ScrollTrigger so every card fires as it
        // scrolls into the mobile viewport from below.
        cardsRef.current.forEach((card, i) => {
          if (!card) return

          // Set initial hidden state so there's no flash-of-content
          gsap.set(card, { opacity: 0, y: 60, scale: 0.95 })

          gsap.to(card, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            ease: 'power3.out',
            // Small stagger based on index so paired cards feel sequential
            delay: (i % 2) * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              toggleActions: 'play none none none',
              // Prevent double-firing when resizing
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
      id="services"
      className="relative bg-transparent py-24 md:py-32 px-8 md:px-12 overflow-hidden select-none"
      style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
    >
      {/* Header */}
      <div className="services-header reveal relative z-10 w-full max-w-7xl mx-auto mb-20 flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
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
              06 / What I Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-[56px] font-black leading-none tracking-tight uppercase text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
            Ser<span className="neon-text-subtle" style={{ color: ACCENT }}>vices</span>
          </h2>
        </div>
        <p className="max-w-lg text-zinc-400 font-light text-base leading-relaxed mt-4" style={{ fontFamily: 'var(--font-display)' }}>
          End-to-end digital solutions crafted with precision engineering and cinematic design sensibility.
        </p>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => {
          const Icon = service.icon
          return (
            <div
              key={i}
              ref={el => cardsRef.current[i] = el}
              className="reveal group relative rounded-[24px] p-8 glass-card corner-accents cursor-pointer transition-all duration-500 flex flex-col pt-[140px] overflow-hidden"
            >
              {/* Unique Generative Noise Art / Interactive Canvas for each card */}
              <ServiceArtCanvas type={service.num} accentRgb={service.accentRgb} />
              {/* Top edge glow */}
              <div
                className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: `linear-gradient(90deg, transparent, rgba(${service.accentRgb}, 0.35), transparent)`,
                  boxShadow: `0 0 8px rgba(${service.accentRgb}, 0.12)`,
                }}
              />

              {/* Hover gradient overlay */}
              <div
                className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(ellipse at top, rgba(${service.accentRgb}, 0.03) 0%, transparent 70%)`,
                }}
              />

              {/* Header */}
              <div className="relative z-10 flex items-start justify-between mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
                  style={{
                    background: `rgba(${service.accentRgb}, 0.06)`,
                    border: `1px solid rgba(${service.accentRgb}, 0.12)`,
                    color: service.accent,
                  }}
                >
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="text-[10px] tracking-widest" style={{ fontFamily: 'var(--font-mono)', color: service.accent }}>
                  {service.num}
                </span>
              </div>

              {/* Content */}
              <div className="relative z-10 flex-1">
                <h3 className="text-xl font-black uppercase text-white tracking-wider mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed mb-6">
                  {service.desc}
                </p>
              </div>

              {/* Features */}
              <div className="relative z-10 pt-5 flex flex-col gap-2" style={{ borderTop: `1px solid rgba(${service.accentRgb}, 0.05)` }}>
                {service.features.map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2">
                    <span
                      className="w-1 h-1 rounded-full flex-shrink-0"
                      style={{ background: service.accent, boxShadow: `0 0 4px ${service.accent}` }}
                    />
                    <span className="text-[11px] tracking-wider text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300" style={{ fontFamily: 'var(--font-mono)' }}>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
