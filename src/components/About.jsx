import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code2, Sparkles, Cpu, Layers, ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)
  const cardRef = useRef(null)
  const glowRef = useRef(null)
  const avatarContainerRef = useRef(null)
  const avatarImgRef = useRef(null)

  // Floating background blobs matching Hero styling
  useEffect(() => {
    const ctx = gsap.context(() => {

      // Mobile only Parallax and Grayscale to Color Reveal
      const mm = gsap.matchMedia()
      mm.add("(max-width: 767px)", () => {
        gsap.set(avatarContainerRef.current, { y: 0 })

        // 1. Entrance: Fade in and Colorize (No parallax overlap)
        const enterTl = gsap.timeline({
          scrollTrigger: {
            trigger: avatarContainerRef.current,
            start: 'top 90%',
            end: 'top 55%', // finishes fading in very early
            scrub: true
          }
        })
        
        enterTl.fromTo(avatarContainerRef.current, { opacity: 0 }, { opacity: 1 }, 0)
        enterTl.fromTo(avatarImgRef.current, { filter: 'grayscale(100%)' }, { filter: 'grayscale(0%)' }, 0)

        // 2. Exit: Parallax down (behind text), fade out, and turn grayscale
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: avatarContainerRef.current,
            start: 'top 15%', // starts exiting very late
            end: 'bottom top',
            scrub: true
          }
        })

        exitTl.to(avatarContainerRef.current, { y: 150, opacity: 0 }, 0)
        exitTl.to(avatarImgRef.current, { filter: 'grayscale(100%)' }, 0)
      })


      // Entrance animations for content inside About
      const mm2 = gsap.matchMedia()

      mm2.add('(min-width: 768px)', () => {
        gsap.from('.about-reveal', {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          opacity: 0,
          y: 40,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
        })
      })

      /* ── MOBILE: per-element scroll reveal ────────────────────────────── */
      mm2.add('(max-width: 767px)', () => {
        const revealEls = sectionRef.current
          ? sectionRef.current.querySelectorAll('.about-reveal')
          : []

        revealEls.forEach((el, i) => {
          gsap.set(el, { opacity: 0, y: 35 })
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
              once: true,
            },
          })
        })
      })

      // Faint organic wandering for background glow blobs
      gsap.to(blob1Ref.current, {
        x: 'random(-50, 50)vw',
        y: 'random(-50, 50)vh',
        duration: 'random(12, 18)',
        repeat: -1,
        repeatRefresh: true,
        ease: 'sine.inOut'
      })

      gsap.to(blob2Ref.current, {
        x: 'random(-50, 50)vw',
        y: 'random(-50, 50)vh',
        duration: 'random(14, 22)',
        repeat: -1,
        repeatRefresh: true,
        ease: 'sine.inOut'
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // 3-D tilt handlers for the main Bio Card
  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2

    gsap.to(cardRef.current, {
      rotateX: -y / 20,
      rotateY: x / 20,
      transformPerspective: 1000,
      ease: 'power1.out',
      duration: 0.3,
    })
    gsap.to(glowRef.current, {
      x: x * 0.3,
      y: y * 0.3,
      opacity: 0.8,
      duration: 0.4
    })
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, ease: 'power2.out', duration: 0.6 })
    gsap.to(glowRef.current, { x: 0, y: 0, opacity: 0, duration: 0.6 })
  }

  // Flashlight hover reveal for Avatar
  const handleAvatarMouseMove = (e) => {
    if (!avatarContainerRef.current) return
    const rect = avatarContainerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    avatarContainerRef.current.style.setProperty('--mouse-x', `${x}px`)
    avatarContainerRef.current.style.setProperty('--mouse-y', `${y}px`)
  }

  const skills = [
    {
      num: '01',
      title: 'Frontend Architecture',
      desc: 'Crafting responsive, low-latency, and scalable interfaces with React and Tailwind CSS.',
      icon: Code2,
      tags: ['React', 'Vite', 'Tailwind', 'Next.js']
    },
    {
      num: '02',
      title: 'Creative Animation',
      desc: 'Designing rich interactive layers and fluid transitions using GSAP and canvas elements.',
      icon: Sparkles,
      tags: ['GSAP', 'WebGL', 'Canvas', 'Framer Motion']
    },
    {
      num: '03',
      title: 'System Design',
      desc: 'Optimizing build pipelines, configurations, and deploying robust applications.',
      icon: Cpu,
      tags: ['Node.js', 'Vite Config', 'Webpack', 'CI/CD']
    },
    {
      num: '04',
      title: 'UI/UX Engineering',
      desc: 'Merging absolute design fidelity with micro-interactions for polished digital journeys.',
      icon: Layers,
      tags: ['Figma', 'Prototyping', 'Interactions', 'Aesthetic Fidelity']
    }
  ]

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-[100svh] md:min-h-[100dvh] bg-transparent flex flex-col justify-center py-24 md:py-32 px-6 md:px-12 overflow-hidden select-none"
      style={{ borderTop: '1px solid rgba(var(--accent-rgb),0.04)' }}
    >
      {/* Ambient Background Glow Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div
          ref={blob1Ref}
          className="absolute w-[450px] h-[450px] rounded-full blur-[140px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: 'rgba(var(--accent-rgb), 0.04)',
            animation: 'breathe 9s ease-in-out infinite',
          }}
        />
        <div
          ref={blob2Ref}
          className="absolute w-[400px] h-[400px] rounded-full blur-[140px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background: 'rgba(var(--accent-bright-rgb), 0.03)',
            animation: 'breathe 11s ease-in-out infinite 3s',
          }}
        />
      </div>

      {/* Background Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center gap-[2vw] text-[18vw] md:text-[25vw] font-black uppercase tracking-[-0.05em] select-none z-0 opacity-15"
      >
        {'ABOUT'.split('').map((char, i) => (
          <span
            key={i}
            style={{
              WebkitTextStroke: '1px rgba(var(--accent-rgb),0.06)',
              color: 'transparent',
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Header Info */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col gap-10">
        <div className="about-reveal">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: 'var(--accent)',
                boxShadow: '0 0 8px var(--accent), 0 0 20px rgba(var(--accent-rgb),0.3)',
                animation: 'dot-pulse 2s ease-in-out infinite',
              }}
            />
            <span
              className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              02 / Biography
            </span>
          </div>
          <h2
            className="text-4xl md:text-[56px] font-black leading-none tracking-tight uppercase text-white m-0"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            About<span className="neon-text-subtle" style={{ color: 'var(--accent)' }}>Me</span>
          </h2>
        </div>

        <div className="about-reveal w-full max-w-5xl mx-auto flex flex-col md:flex-row gap-10 md:gap-16 items-center">
          <div 
            ref={avatarContainerRef}
            onMouseMove={handleAvatarMouseMove}
            className="w-full max-w-[280px] aspect-[3/4] md:max-w-none md:w-80 md:aspect-auto md:h-96 shrink-0 rounded-2xl overflow-hidden border border-zinc-800/60 shadow-2xl group cursor-crosshair relative bg-zinc-950"
          >
            {/* Animated Gradient Background */}
            <div 
              className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-700 z-0"
              style={{
                background: 'linear-gradient(45deg, var(--accent), #7b2cbf, #00d2ff, var(--accent))',
                backgroundSize: '300% 300%',
                animation: 'gradientXY 8s ease infinite'
              }}
            />

            {/* Base Image (Grayscale on Desktop) */}
            <img 
              ref={avatarImgRef}
              src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1783375522/Portfolio/i6hetfmrauddu4v931s8.png" 
              alt="Srinivash R.T" 
              className="absolute inset-0 w-full h-full object-cover md:grayscale transition-transform duration-700 z-10 group-hover:scale-105"
            />

            {/* Flashlight Color Reveal (Desktop Only) */}
            <img 
              src="https://res.cloudinary.com/dvmuf6jfj/image/upload/v1783375522/Portfolio/i6hetfmrauddu4v931s8.png" 
              alt="Srinivash R.T Color Reveal" 
              className="hidden md:block absolute inset-0 w-full h-full object-cover z-20 transition-all duration-300 pointer-events-none opacity-0 group-hover:opacity-100 group-hover:scale-105"
              style={{
                WebkitMaskImage: 'radial-gradient(circle 120px at var(--mouse-x, -200px) var(--mouse-y, -200px), black 0%, transparent 100%)',
                maskImage: 'radial-gradient(circle 120px at var(--mouse-x, -200px) var(--mouse-y, -200px), black 0%, transparent 100%)',
              }}
            />
          </div>

          <div className="flex-1 flex flex-col justify-center text-center md:text-left relative z-20 drop-shadow-lg md:drop-shadow-none">
            <p
              className="text-xs md:text-sm tracking-wider text-zinc-400 uppercase mb-4"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              Mission &amp; Philosophy
            </p>
            <p className="text-sm md:text-2xl text-zinc-300 font-light leading-relaxed m-0" style={{ fontFamily: 'var(--font-display)' }}>
              I'm Srinivash R.T, a Full Stack Developer based in Salem, India. I believe great software comes from engineering, not shortcuts. AI is part of my workflow, but every solution is built with thoughtful architecture, maintainable code, and attention to detail.
            </p>
            <p className="text-lg md:text-2xl mt-4 text-zinc-300 font-light leading-relaxed m-0" style={{ fontFamily: 'var(--font-display)' }}>
              I've successfully delivered <span className="text-white font-medium">4+</span> production projects that are actively used in real-world environments.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Bio Card & Skills Grid */}

      {/* <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-auto">

       
        <div className="about-reveal lg:col-span-5 flex justify-center lg:justify-start" style={{ perspective: '1200px' }}>
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="
              relative w-full max-w-[360px] p-8 md:p-10
              rounded-[24px] overflow-hidden cursor-pointer
              group transform-gpu flex flex-col justify-between min-h-[420px]
              glass-card corner-accents
            "
          >
            
            <div
              ref={glowRef}
              aria-hidden="true"
              className="absolute -inset-8 opacity-35 pointer-events-none z-[1]"
              style={{
                background: 'radial-gradient(circle, rgba(var(--accent-rgb),0.18) 0%, transparent 70%)',
                filter: 'blur(22px)',
              }}
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 z-[2] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, rgba(var(--accent-rgb),0.04) 45%, rgba(var(--accent-bright-rgb),0.04) 50%, transparent 55%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 3s ease-in-out infinite',
              }}
            />

            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{
                    background: 'rgba(var(--accent-rgb),0.05)',
                    border: '1px solid rgba(var(--accent-rgb),0.1)',
                    color: 'var(--accent)',
                  }}
                >
                  <Sparkles className="w-6 h-6 stroke-[1.8]" />
                </div>
                <span
                  className="text-xs tracking-widest"
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}
                >
                  SC // 01
                </span>
              </div>

              <div>
                <h3
                  className="text-2xl font-black uppercase text-white tracking-wide mb-3"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Creative <br />Front-end Developer
                </h3>
                <p className="text-sm text-zinc-400 font-light leading-relaxed">
                  Based in Kabul, developing high-end interactive systems. I love turning complex logic into aesthetic fluid experiences.
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 flex items-center justify-between" style={{ borderTop: '1px solid rgba(239, 68, 68,0.06)' }}>
              <span
                className="text-[9px] tracking-widest text-zinc-500 uppercase"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                Interactive Profile
              </span>
              <span className="text-white flex items-center gap-1 text-xs font-semibold transition-colors duration-300 group-hover:text-red-500">
                Explore Skills <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </div>

    
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="
                  about-reveal group relative p-6 md:p-8
                  rounded-[20px] glass-card corner-accents
                  transition-all duration-500 flex flex-col justify-between gap-4
                  cursor-pointer
                "
              >
               
                <div
                  className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none"
                  style={{
                    background: 'linear-gradient(135deg, rgba(var(--accent-rgb),0.03) 0%, rgba(var(--accent-bright-rgb),0.02) 100%)',
                  }}
                />

              
                <div
                  className="absolute top-0 left-[10%] right-[10%] h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(var(--accent-rgb),0.3), transparent)',
                    boxShadow: '0 0 8px rgba(var(--accent-rgb),0.15)',
                  }}
                />

                <div className="relative z-10 flex justify-between items-start">
                  <span
                    className="text-[10px] tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}
                  >
                    {skill.num}
                  </span>
                  <Icon className="w-5 h-5 text-zinc-500 group-hover:text-red-500 transition-colors duration-300 stroke-[1.8]" />
                </div>

                <div className="relative z-10">
                  <h4
                    className="text-lg font-black uppercase text-white tracking-wider mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {skill.title}
                  </h4>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {skill.desc}
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-1.5 pt-2">
                  {skill.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[9px] tracking-wider text-zinc-500 transition-all duration-300 group-hover:text-zinc-300"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        background: 'rgba(var(--accent-rgb),0.03)',
                        border: '1px solid rgba(var(--accent-rgb),0.06)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div> */}

      {/* Footer Line with beautiful mini ribbon */}
      {/* <div
        className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end w-full pt-8 mt-16 gap-6"
        style={{ borderTop: '1px solid rgba(var(--accent-rgb),0.04)' }}
      >
        <div>
          <span
            className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase block mb-1"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Focus Areas
          </span>
          <p className="text-xs font-semibold text-zinc-400 m-0">
            High Fidelity Graphics <span style={{ color: 'var(--accent)' }}>•</span> Interaction Physics <span style={{ color: 'var(--accent)' }}>•</span> Modern Web Architecture
          </p>
        </div>
        <span
          className="text-[10px] tracking-widest text-zinc-600 uppercase"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          © 2026 Srinivash CByadd
        </span>
      </div> */}
    </section>
  )
}
