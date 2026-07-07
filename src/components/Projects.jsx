import { useRef, useEffect, useState } from 'react'
import ProjectModal from './ProjectModal'
import { localCloudMarkdown } from '../data/localCloudArchitecture'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import portfolioData from '../data/portfolioData.json'
import localCloudImg from '../assets/local_cloud.png'
import quantumPortfolioImg from '../assets/quantum_portfolio.png'
import cryptoVaultImg from '../assets/crypto_vault.png'
import neuralStudioImg from '../assets/neural_studio.png'

gsap.registerPlugin(ScrollTrigger)

const ACCENT     = '#ff003c'
const ACCENT_RGB = '255, 0, 60'
const CYAN       = '#ff3366'
const CYAN_RGB   = '255, 51, 102'

/* ── All pages shared between mobile + desktop ───────────────────────────── */
const ALL_PAGES = [
  { type: 'cover', projectNum: null, color: ACCENT, colorRgb: ACCENT_RGB, leftPageImage: null },
  { ...portfolioData.projects[0].pages[0], projectNum: '01', projectTitle: 'Local Cloud Platform', color: ACCENT, colorRgb: ACCENT_RGB, leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780244947/gnwjk6ijsitozzalv0os.png' },
  { ...portfolioData.projects[0].pages[1], projectNum: '01', projectTitle: 'Local Cloud Platform', color: ACCENT, colorRgb: ACCENT_RGB,
    leftPageImage: ['https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780244947/rpod2ij0fz0ztyrsvz9d.png','https://res.cloudinary.com/dvmuf6jfj/image/upload/v1780244947/ssp0v3v7ww6zmgafzfxt.png'] },
  { ...portfolioData.projects[1].pages[0], projectNum: '02', projectTitle: 'Adscape CMS',    color: CYAN,   colorRgb: CYAN_RGB,   leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782546439/frltumhkpme8xmwpyaxn.png' },
  { ...portfolioData.projects[1].pages[1], projectNum: '02', projectTitle: 'Adscape CMS',    color: CYAN,   colorRgb: CYAN_RGB,   leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782555685/d7mqyzwn4ssexsueyrw0.jpg' },
  { ...portfolioData.projects[2].pages[0], projectNum: '03', projectTitle: 'Well2Day Player App', color: ACCENT, colorRgb: ACCENT_RGB, leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782546558/dqvrmavjbrck6c956z6h.png' },
  { ...portfolioData.projects[3].pages[0], projectNum: '04', projectTitle: "Duffy's Furniture",        color: CYAN,   colorRgb: CYAN_RGB,   leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782547391/itasvlehjhdoaohjiqpv.png' },
  { ...portfolioData.projects[3].pages[1], projectNum: '04', projectTitle: "Duffy's Furniture",        color: CYAN,   colorRgb: CYAN_RGB,   leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782547391/onuezjqnxs9agzo1efsp.png' },
  { ...portfolioData.projects[4].pages[0], projectNum: '05', projectTitle: '3D Renders', color: ACCENT, colorRgb: ACCENT_RGB, leftPageImage: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782554715/mkfzuv5ces4udnfqkewa.png' },
  { ...portfolioData.projects[4].pages[1], projectNum: '05', projectTitle: '3D Renders', color: ACCENT, colorRgb: ACCENT_RGB,
    leftPageImage: ['https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782554716/gpfrjb0trzjvw0bmp8cj.png','https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782554901/rkevbvqv2a1mt5qqbdkx.png'] },
  { ...portfolioData.projects[4].pages[2], projectNum: '05', projectTitle: '3D Renders', color: ACCENT, colorRgb: ACCENT_RGB,
    leftPageImage: ['https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782569119/aps4nyiquetycuvgwd9r.png','https://res.cloudinary.com/dvmuf6jfj/image/upload/v1782569278/ywb3hfe6ypxcdifmbgoh.jpg'] },
]
const N = ALL_PAGES.length

export default function Projects() {
  const sectionRef     = useRef(null)
  const bookWrapperRef = useRef(null)   // desktop
  const pagesRef       = useRef([])     // desktop
  const mobilePgRefs   = useRef([])     // mobile
  const dotsRef        = useRef([])     // mobile dots
  const lastIndexRef   = useRef(-1)     // optimization for mobile scroll

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const handleProjectClick = (page) => {
    if (page.projectNum && ['01', '02', '03', '04', '05'].includes(page.projectNum)) {
      let projectPages = ALL_PAGES.filter(p => p.projectNum === page.projectNum)
      
      // Do not group 3D render pages together, show them individually
      if (page.projectNum === '05') {
        projectPages = [page]
      }

      const allImages = []
      projectPages.forEach(p => {
        if (p.leftPageImage) {
          if (Array.isArray(p.leftPageImage)) {
            allImages.push(...p.leftPageImage)
          } else {
            allImages.push(p.leftPageImage)
          }
        }
      })
      setActiveProject({ ...page, allImages })
      setIsModalOpen(true)
    }
  }

  useEffect(() => {
    const ctx = gsap.context(() => {


      const isMobile = window.innerWidth < 768

      /* ── MOBILE: portrait single-face flip book ─────────────────────── *
       *  No onUpdate z-index hack needed.                                  *
       *  backfaceVisibility:hidden on front face makes flipped pages       *
       *  transparent → next page in the stack becomes visible naturally.  */
      if (isMobile) {
        mobilePgRefs.current.forEach(p => { if (p) gsap.set(p, { rotateY: 0 }) })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${N * (window.innerHeight * 1.2)}`, // Increased distance for a 'stronger' anchor
            pin: true,
            scrub: 0.6, // Adds a smooth interpolation delay to the flip mechanics
            onUpdate: (self) => {
              const currIndex = Math.round(self.progress * (N - 1))
              if (lastIndexRef.current !== currIndex) {
                lastIndexRef.current = currIndex
                dotsRef.current.forEach((dot, i) => {
                  if (!dot) return
                  if (i === currIndex) {
                    dot.style.width = '16px'
                    dot.style.background = ACCENT
                  } else {
                    dot.style.width = '5px'
                    dot.style.background = 'rgba(255,255,255,0.1)'
                  }
                })
              }
            }
          },
        })

        // Flip pages 0 → N-2 sequentially (last page stays as visible back)
        for (let i = 0; i < N - 1; i++) {
          tl.to(mobilePgRefs.current[i], {
            rotateY: -180,
            duration: 1,
            ease: 'none', // Removed ease for instantly snappy 1:1 scroll sync
          }, i)
        }
        return
      }

      /* ── DESKTOP: two-page spread flip book ─────────────────────────── */
      pagesRef.current.forEach(p => { if (p) gsap.set(p, { rotateY: 0 }) })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top -80px',
          end: `+=${N * 800}`,
          pin: true,
          scrub: 1,
          onUpdate: () => {
            pagesRef.current.forEach((p, i) => {
              if (!p) return
              const rot = gsap.getProperty(p, 'rotateY')
              p.style.zIndex = rot <= -90 ? i : N - i
            })
          },
        },
      })
      tl.to(bookWrapperRef.current, { xPercent: 50, duration: 1, ease: 'power1.inOut' }, 0)
      for (let i = 0; i < N - 1; i++) {
        tl.to(pagesRef.current[i], { rotateY: -180, duration: 1, ease: 'power1.inOut' }, i)
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])



  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-transparent py-8 md:py-32 h-[100svh] md:h-auto min-h-[550px] md:min-h-0 select-none flex flex-col justify-center overflow-hidden"
      style={{ borderTop: `1px solid rgba(${ACCENT_RGB}, 0.04)` }}
    >
      {/* Header */}
      <div className="projects-header relative z-10 w-full max-w-7xl mx-auto mb-2 md:mb-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-start gap-3 md:gap-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full" style={{ background: ACCENT, boxShadow: `0 0 8px ${ACCENT}, 0 0 20px rgba(${ACCENT_RGB},0.3)`, animation: 'dot-pulse 2s ease-in-out infinite' }} />
            <span className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>04 / Selected Work</span>
          </div>
          <h2 className="text-4xl md:text-[64px] font-black leading-none tracking-tight uppercase text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
            Pro<span className="neon-text-subtle" style={{ color: ACCENT }}>jects</span>
          </h2>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          MOBILE — portrait single-face 3D flip book
          8 pages (same as desktop). Each page is a single-face card:
          image top 40% + content bottom 60%.
          backfaceVisibility:hidden makes flipped pages transparent → no
          z-index juggling needed. Pages reveal naturally from the stack.
      ══════════════════════════════════════════════════════════════════════ */}
      <div
        className="md:hidden relative z-10 w-full flex flex-col items-center mt-0 flex-1 justify-center min-h-0"
        style={{ perspective: '1200px' }}
      >
        {/* Hint */}
        <div className="flex items-center gap-1.5 mb-2 shrink-0">
          <span className="w-1 h-1 rounded-full" style={{ background: ACCENT }} />
          <span className="text-[9px] tracking-[0.22em] text-zinc-600 uppercase font-mono">scroll to flip</span>
          <span className="w-1 h-1 rounded-full" style={{ background: ACCENT }} />
        </div>

        {/* Book */}
        <div
          className="relative mx-auto w-[85vw] max-w-[340px]"
          style={{ height: '55vh', minHeight: '400px', maxHeight: '500px' }}
        >
          {/* Shadow back-cover */}
          <div className="absolute inset-0 rounded-2xl"
            style={{ background: '#040406', boxShadow: '6px 8px 40px rgba(0,0,0,1), 0 0 0 1px rgba(255,255,255,0.04)', transform: 'translateZ(-2px)' }} />

          {/* Pages — rendered inline so refs are stable across renders */}
          {ALL_PAGES.map((page, i) => {
            const isCover = page.type === 'cover'
            return (
              <div
                key={i}
                ref={el => mobilePgRefs.current[i] = el}
                className="absolute inset-0 origin-left"
                style={{ zIndex: N - i, transform: 'rotateY(0deg)' }}
              >
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden flex flex-col cursor-pointer hover:shadow-2xl hover:scale-[1.01] transition-transform duration-200"
                  onClick={() => page.projectNum && handleProjectClick(page)}
                  style={{
                    backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
                    background: isCover ? '#0a0a0c' : 'rgba(11,11,13,1)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderLeft: '3px solid rgba(255,255,255,0.03)',
                  }}
                >
                  <div className="absolute left-0 top-5 bottom-5 w-[2px] rounded-full pointer-events-none z-10"
                    style={{ background: `linear-gradient(to bottom, transparent, ${page.color}90, transparent)` }} />

                  {isCover && (
                    <div className="flex-1 flex flex-col items-center justify-center gap-5 p-8 relative">
                      <div className="absolute inset-0 pointer-events-none"
                        style={{ background: `radial-gradient(ellipse at 65% 25%, ${ACCENT}18, transparent 65%)` }} />
                      <div className="w-14 h-14 rounded-full border border-zinc-700/60 bg-zinc-900/60 flex items-center justify-center">
                        <span className="text-white font-bold text-base" style={{ fontFamily: 'var(--font-display)' }}>CB</span>
                      </div>
                      <div className="text-center">
                        <h2 className="text-[32px] font-black text-white uppercase leading-none tracking-widest" style={{ fontFamily: 'var(--font-display)' }}>Selected<br />Works</h2>
                        <div className="h-[1px] w-10 mx-auto mt-4 mb-3 bg-zinc-700/60" />
                        <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-mono">2024 — 2026</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT, animation: 'dot-pulse 2s ease-in-out infinite' }} />
                        <span className="text-[9px] text-zinc-600 uppercase tracking-[0.16em] font-mono">Scroll to explore</span>
                      </div>
                      <div className="absolute right-3.5 top-4 bottom-4 flex flex-col justify-between pointer-events-none opacity-[0.12]">
                        {[...Array(9)].map((_, k) => <div key={k} className="w-2.5 h-[1px] bg-zinc-400" />)}
                      </div>
                    </div>
                  )}

                  {!isCover && (
                    <>
                      {/* Image top 40% — desktop-style indicators */}
                      <div className="shrink-0 relative overflow-hidden bg-zinc-950" style={{ height: '40%' }}>
                        <div 
                          className="absolute inset-0 z-20 cursor-pointer"
                          onClick={() => handleProjectClick(page)}
                        />
                        {page.leftPageImage && (
                          Array.isArray(page.leftPageImage) ? (
                            <div className="absolute inset-0 flex gap-1.5 p-2">
                              {page.leftPageImage.map((src, k) => (
                                <div key={k} className="flex-1 rounded-xl overflow-hidden border border-zinc-800/40">
                                  <img src={src} alt="" className="w-full h-full object-cover" />
                                </div>
                              ))}
                            </div>
                          ) : (
                            <img src={page.leftPageImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
                          )
                        )}

                        {/* Gradient fade bottom */}
                        <div className="absolute inset-x-0 bottom-0 h-14 pointer-events-none z-10"
                          style={{ background: 'linear-gradient(to top, rgba(11,11,13,1), transparent)' }} />

                        {/* Desktop-style PROJECT // 01 badge */}
                        <div className="absolute top-2.5 left-2.5 z-20 pointer-events-none">
                          <span
                            className="text-[9px] font-mono tracking-[0.25em] uppercase px-2.5 py-1 rounded-lg border"
                            style={{
                              color: page.color,
                              borderColor: `${page.color}25`,
                              background: 'rgba(0,0,0,0.95)',
                              // backdropFilter removed for mobile 3D performance
                            }}
                          >
                            PROJECT // {page.projectNum}
                          </span>
                        </div>

                        {/* Corner bracket accents (like desktop back page) */}
                        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r pointer-events-none z-20"
                          style={{ borderColor: `${page.color}60` }} />
                        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l pointer-events-none z-20"
                          style={{ borderColor: `${page.color}60` }} />

                        {/* Bottom status bar — like desktop SYS_STATUS */}
                        <div
                          className="absolute bottom-2 left-2 right-2 z-20 pointer-events-none flex items-center gap-2 px-2 py-1 rounded border"
                          style={{
                            background: 'rgba(0,0,0,0.95)',
                            // backdropFilter removed for mobile
                            borderColor: 'rgba(255,255,255,0.05)',
                          }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full shrink-0 animate-pulse" style={{ background: page.color }} />
                          <span className="text-[7px] font-mono tracking-widest text-zinc-500 uppercase">SYS_STATUS: ONLINE</span>
                          <span className="text-zinc-700 text-[7px]">|</span>
                          <span className="text-[7px] font-mono tracking-widest uppercase ml-auto" style={{ color: page.color }}>
                            REF // {page.projectNum}
                          </span>
                        </div>
                      </div>

                      {/* Info bottom 60% */}
                      <div className="flex-1 flex flex-col justify-between p-3 min-h-0 overflow-hidden">
                        <div className="flex-1 min-h-0">
                          <div className="flex items-center gap-1.5 mb-1.5">
                            <span className="text-[7px] tracking-widest text-zinc-500 uppercase font-mono">{page.year}</span>
                            <span style={{ color: page.color, fontSize: '4px' }}>●</span>
                            <span className="text-[7px] tracking-widest text-zinc-500 uppercase font-mono">{page.role}</span>
                          </div>
                          <h3 className="text-[15px] font-black uppercase text-white tracking-tight leading-none mb-1"
                            style={{ fontFamily: 'var(--font-display)' }}>{page.projectTitle}</h3>
                          {page.type === 'feature' && (
                            <p className="text-[10px] font-semibold text-zinc-300 leading-tight mb-1">{page.subtitle}</p>
                          )}
                          <p className="text-[8px] text-zinc-600 uppercase tracking-widest font-mono mb-2">
                            {page.type === 'feature' ? 'Feature Deep Dive' : page.subtitle}
                          </p>
                           <div className="h-[1px] mb-2" style={{ background: `linear-gradient(to right, ${page.color}50, transparent)` }} />
                          {page.quote && (
                            <p className="text-[10px] text-zinc-300 font-light italic leading-relaxed max-w-sm mb-2 border-l border-zinc-600 pl-2">
                              "{page.quote}"
                            </p>
                          )}
                          <p className="text-[9px] text-zinc-400 font-light leading-relaxed mb-1.5"
                            style={{ overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>{page.desc}</p>
                          <div className="flex flex-wrap gap-1">
                            {page.tags?.map((tag, tIdx) => (
                              <span key={tIdx} className="px-1.5 py-0.5 rounded text-[7px] tracking-wide text-zinc-400 font-mono"
                                style={{ background: `rgba(${page.colorRgb},0.05)`, border: `1px solid rgba(${page.colorRgb},0.14)` }}>{tag}</span>
                            ))}
                          </div>
                        </div>
                        <div className="flex justify-between items-end pt-2 shrink-0">
                          <span className="text-[42px] font-black leading-none"
                            style={{ fontFamily: 'var(--font-display)', WebkitTextStroke: `1px ${page.color}`, color: 'transparent', opacity: 0.2 }}>
                            {page.projectNum}
                          </span>
                          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                            style={{ border: `1.5px solid ${page.color}`, color: page.color, boxShadow: `0 0 10px ${page.color}40` }}>
                            <ArrowUpRight className="w-3 h-3" />
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Page dots */}
        <div className="flex items-center gap-1.5 mt-3 shrink-0">
          {ALL_PAGES.map((_, i) => (
            <div key={i} ref={el => dotsRef.current[i] = el} className="rounded-full transition-all duration-300"
              style={{ width: i === 0 ? '16px' : '5px', height: '5px', background: i === 0 ? ACCENT : 'rgba(255,255,255,0.1)' }} />
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════
          DESKTOP — original two-page 3D spread (unchanged)
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:block">
        <div className="book-container relative z-10 w-full h-[530px] flex items-center justify-center" style={{ perspective: '3000px' }}>
          <div ref={bookWrapperRef} className="relative max-w-2xl w-full h-[400px] translate-x-0" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute inset-0 w-full h-full rounded-r-[28px] border-y border-r border-zinc-800"
              style={{ background: '#0a0a0c', boxShadow: '20px 0 50px rgba(0,0,0,0.8)', transform: 'translateZ(-1px)' }} />

            {ALL_PAGES.map((page, i) => (
              <div key={i} ref={el => pagesRef.current[i] = el}
                className="absolute top-0 left-0 w-full h-full origin-left"
                style={{ zIndex: N - i, transformStyle: 'preserve-3d', transform: 'rotateY(0deg)', backfaceVisibility: 'visible' }}>

                {/* PAGE FRONT */}
                <div 
                  className="absolute inset-0 w-full h-full rounded-r-[28px] flex flex-col justify-between overflow-hidden cursor-pointer hover:shadow-[0_0_30px_rgba(255,0,60,0.15)] transition-shadow duration-500"
                  onClick={() => page.projectNum && handleProjectClick(page)}
                  style={{ background: page.type === 'cover' ? '#0a0a0c' : 'rgba(17,17,19,1)', border: '1px solid rgba(255,255,255,0.04)', borderLeft: '4px solid rgba(255,255,255,0.02)', boxShadow: '-5px 0 20px rgba(0,0,0,0.5)', backfaceVisibility: 'hidden', transform: 'rotateY(0deg) translateZ(1px)' }}>
                  {page.type === 'cover' && (
                    <div className="w-full h-full p-12 flex flex-col items-center justify-center relative">
                      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-soft-light" />
                      <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-[100px] pointer-events-none" />
                      <div className="w-full h-full border border-zinc-800/50 rounded-2xl flex flex-col items-center justify-center p-8 text-center gap-6 relative z-10">
                        <div className="w-16 h-16 rounded-full flex items-center justify-center border border-zinc-700 bg-zinc-900/50">
                          <span className="text-white text-xl font-bold font-display">CB</span>
                        </div>
                        <h2 className="text-4xl font-black text-white uppercase tracking-widest font-display">Selected<br />Works</h2>
                        <div className="h-[1px] w-12 bg-zinc-700" />
                        <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">2024 — 2026</p>
                      </div>
                    </div>
                  )}
                  {page.type === 'overview' && (
                    <div className="w-full h-full p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs tracking-widest text-zinc-500 uppercase font-mono">{page.year}</span>
                          <span style={{ color: page.color, fontSize: '8px' }}>●</span>
                          <span className="text-xs tracking-widest text-zinc-500 uppercase font-mono">{page.role}</span>
                        </div>
                        <h3 className="text-3xl font-black uppercase text-white tracking-tight leading-none mb-1.5" style={{ fontFamily: 'var(--font-display)' }}>{page.projectTitle}</h3>
                        <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-mono mb-1.5">{page.subtitle}</p>
                        {page.quote && (
                          <p className="text-xs text-zinc-300 font-light italic leading-relaxed max-w-sm mb-4 border-l-2 border-zinc-600 pl-3">
                            "{page.quote}"
                          </p>
                        )}
                        <p className="text-xs text-zinc-400 font-light leading-relaxed max-w-sm mb-4 line-clamp-5">{page.desc}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {page.tags?.map((tag, tIdx) => (
                            <span key={tIdx} className="px-2 py-0.5 rounded text-[10px] tracking-wider text-zinc-400 font-mono"
                              style={{ background: `rgba(${page.colorRgb},0.05)`, border: `1px solid rgba(${page.colorRgb},0.1)` }}>{tag}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        <span className="text-5xl font-black leading-none tracking-tighter"
                          style={{ fontFamily: 'var(--font-display)', WebkitTextStroke: `1px ${page.color}`, color: 'transparent', textShadow: `0 0 6px ${page.color}80`, opacity: 0.35 }}>{page.projectNum}</span>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ border: `1.5px solid ${page.color}`, color: page.color, boxShadow: `0 0 8px ${page.color}60, inset 0 0 8px ${page.color}25` }}>
                          <ArrowUpRight className="w-4 h-4" style={{ filter: `drop-shadow(0 0 2px ${page.color})` }} />
                        </div>
                      </div>
                    </div>
                  )}
                  {page.type === 'feature' && (
                    <div className="w-full h-full p-12 flex flex-col justify-center bg-zinc-950/50">
                      <span className="text-xs text-zinc-500 uppercase tracking-widest font-mono mb-4">Feature Deep Dive</span>
                      <h3 className="text-4xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'var(--font-display)' }}>{page.subtitle}</h3>
                      {page.quote && (
                        <p className="text-sm text-zinc-300 font-light italic leading-relaxed max-w-sm mb-6 border-l-2 border-zinc-600 pl-4">
                          "{page.quote}"
                        </p>
                      )}
                      <p className="text-sm text-zinc-400 font-light leading-relaxed mb-8">{page.desc}</p>
                      <div className="flex flex-wrap gap-2 mb-auto">
                        {page.tags?.map((tag, tIdx) => (
                          <span key={tIdx} className="px-3 py-1 rounded border border-zinc-800 text-xs text-zinc-400 font-mono">{tag}</span>
                        ))}
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        <span className="text-5xl font-black leading-none tracking-tighter"
                          style={{ fontFamily: 'var(--font-display)', WebkitTextStroke: `1px ${page.color}`, color: 'transparent', textShadow: `0 0 6px ${page.color}80`, opacity: 0.35 }}>{page.projectNum}</span>
                        <div className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ border: `1.5px solid ${page.color}`, color: page.color, boxShadow: `0 0 8px ${page.color}60, inset 0 0 8px ${page.color}25` }}>
                          <ArrowUpRight className="w-4 h-4" style={{ filter: `drop-shadow(0 0 2px ${page.color})` }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* PAGE BACK (left-side image page) */}
                <div className="absolute inset-0 w-full h-full rounded-l-[28px] overflow-hidden"
                  style={{ background: 'rgba(10,10,12,1)', border: '1px solid rgba(255,255,255,0.03)', borderRight: '4px solid rgba(255,255,255,0.08)', boxShadow: '5px 0 25px rgba(0,0,0,0.6)', backfaceVisibility: 'hidden', transform: 'rotateY(180deg) translateZ(1px)' }}>
                  <div className="relative w-full h-full p-2">
                    {ALL_PAGES[i + 1]?.projectNum && (
                      <div className="absolute top-6 left-6 z-20 pointer-events-none">
                        <span className="text-[10px] font-mono tracking-[0.25em] bg-black/85 backdrop-blur-md px-3.5 py-1.5 rounded-lg border uppercase"
                          style={{ color: ALL_PAGES[i + 1]?.color || ACCENT, borderColor: `${ALL_PAGES[i + 1]?.color || ACCENT}20` }}>
                          PROJECT // {ALL_PAGES[i + 1]?.projectNum}
                        </span>
                      </div>
                    )}
                    {ALL_PAGES[i + 1]?.type === 'overview' && (
                      <>
                        <div className="absolute inset-4 pointer-events-none border border-white/5 rounded-2xl z-10">
                          {[['top-0 left-0 border-t border-l'],['top-0 right-0 border-t border-r'],['bottom-0 left-0 border-b border-l'],['bottom-0 right-0 border-b border-r']].map(([cls], k) => (
                            <div key={k} className={`absolute w-4 h-4 ${cls}`} style={{ borderColor: `${ALL_PAGES[i + 1]?.color || ACCENT}60` }} />
                          ))}
                        </div>
                        <div className="absolute bottom-6 right-8 z-20 pointer-events-none flex items-center gap-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded border border-white/5 text-[8px] font-mono tracking-widest text-zinc-500 uppercase">
                          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: ALL_PAGES[i + 1]?.color || ACCENT }} />
                          <span>SYS_STATUS: ONLINE</span><span className="text-zinc-700">|</span>
                          <span>LINK: SECURE</span><span className="text-zinc-700">|</span>
                          <span style={{ color: ALL_PAGES[i + 1]?.color || ACCENT }}>REF_ID // {ALL_PAGES[i + 1]?.projectNum}</span>
                        </div>
                      </>
                    )}
                    {ALL_PAGES[i + 1]?.leftPageImage && (
                      <div className="absolute inset-0 p-4 flex items-center justify-center">
                        {Array.isArray(ALL_PAGES[i + 1].leftPageImage) ? (
                          <div className="w-full h-full flex flex-col gap-4">
                            {ALL_PAGES[i + 1].leftPageImage.map((src, imgIdx) => (
                              <div key={imgIdx} className="flex-1 rounded-2xl overflow-hidden border border-zinc-800/40 bg-zinc-950">
                                <img src={src} alt="" className="w-full h-full object-contain hover:scale-[1.02] transition-transform duration-500" />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="w-full h-full rounded-2xl overflow-hidden border border-zinc-800/40 bg-zinc-950">
                            <img src={ALL_PAGES[i + 1].leftPageImage} alt="" className="w-full h-full object-contain hover:scale-[1.02] transition-transform duration-500" />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Project Details Modal */}
      <ProjectModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        project={activeProject || {}}
        title={activeProject?.projectTitle || ''}
      />
    </section>
  )
}