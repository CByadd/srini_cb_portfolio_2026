import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Server, Activity, Zap, ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
import { localCloudMarkdown } from '../data/localCloudArchitecture'
import { adscapeMarkdown } from '../data/adscapeArchitecture'
import { well2dayMarkdown } from '../data/well2dayArchitecture'
import { duffysMarkdown } from '../data/duffysArchitecture'

export default function ProjectModal({ isOpen, onClose, project, title }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [fullscreenDiagram, setFullscreenDiagram] = useState(null)

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setCurrentImageIndex(0)
      setFullscreenDiagram(null)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen, project])

  // Scroll reveal animation for modal content
  useEffect(() => {
    if (!isOpen) return
    
    // Give the DOM a moment to render the markdown before calculating scroll positions
    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const elements = gsap.utils.toArray('.modal-reveal, .prose > *')
        
        elements.forEach((el, i) => {
          gsap.fromTo(el, 
            { opacity: 0, y: 20 },
            {
              opacity: 1, 
              y: 0,
              duration: 0.5,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                scroller: '#modal-scroll-container',
                start: 'top 95%',
                toggleActions: 'play none none none'
              }
            }
          )
        })
      })
      return () => ctx.revert()
    }, 450) // Wait for modal spring animation to finish before animating text
    
    return () => clearTimeout(timer)
  }, [isOpen, project])

  const images = project.projectNum === '05'
    ? (project.allImages && project.allImages.length > 0 
      ? project.allImages 
      : (Array.isArray(project.leftPageImage) 
        ? project.leftPageImage 
        : project.leftPageImage ? [project.leftPageImage] : []))
    : []

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length)
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)

  // Determine content based on projectNum
  let content = ''
  if (project.projectNum === '01') content = localCloudMarkdown
  else if (project.projectNum === '02') content = adscapeMarkdown
  else if (project.projectNum === '03') content = well2dayMarkdown
  else if (project.projectNum === '04') content = duffysMarkdown

  const modalContentNode = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center md:p-8"
          style={{ perspective: '1200px' }}
        >
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute inset-0 bg-black/85"
            onClick={onClose}
          />
          
          {/* Modal Container */}
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
            className="relative w-full max-w-4xl h-[100dvh] md:h-[85vh] bg-[#0a0a0c] md:border border-white/10 md:rounded-[32px] flex flex-col overflow-hidden md:shadow-2xl"
          >
            {/* Edge glare */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

            {/* Header */}
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/5 bg-[#0a0a0c] sticky top-0 z-50">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#ff003c] animate-pulse" style={{ boxShadow: '0 0 10px #ff003c' }} />
                <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-white font-display">
                  {title || 'Project Details'}
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-[#ff003c] hover:bg-[#ff003c]/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Scrollable Markdown Content */}
            <div 
              id="modal-scroll-container"
              className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar"
              style={{ overscrollBehavior: 'contain' }}
              data-lenis-prevent
            >
              {/* Image Gallery / Carousel */}
              {images.length > 0 && (
                <div className="modal-reveal relative w-full aspect-video mb-10 rounded-2xl overflow-hidden bg-black/50 border border-white/5 shadow-lg">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentImageIndex}
                      src={images[currentImageIndex]}
                      alt="Project Preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0 w-full h-full object-contain"
                    />
                  </AnimatePresence>
                  
                  {images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#ff003c] transition-colors z-10"
                      >
                        <ChevronLeft className="w-6 h-6" />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-[#ff003c] transition-colors z-10"
                      >
                        <ChevronRight className="w-6 h-6" />
                      </button>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                        {images.map((_, i) => (
                          <div 
                            key={i} 
                            className={`w-2 h-2 rounded-full transition-colors ${i === currentImageIndex ? 'bg-[#ff003c]' : 'bg-white/30'}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {!content && (
                <div className="modal-reveal mb-8">
                  {project.subtitle && <h3 className="text-2xl font-bold mb-4 font-display text-white">{project.subtitle}</h3>}
                  {project.desc && <p className="text-zinc-400 leading-relaxed mb-6">{project.desc}</p>}
                  {project.tags && (
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded border border-white/10 text-xs font-mono bg-white/5 text-zinc-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {content && (
                <div className="prose prose-invert prose-zinc max-w-none">
                <style>{`
                  /* Markdown Element Spacing & Typography */
                  .prose {
                    font-size: 0.95rem;
                    line-height: 1.7;
                    color: #d4d4d8; /* zinc-300 */
                  }
                  .prose p {
                    margin-bottom: 1.5rem;
                  }
                  .prose h1, .prose h2, .prose h3 {
                    font-family: var(--font-display, sans-serif);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin-top: 2.5rem;
                    margin-bottom: 1rem;
                  }
                  .prose h1 {
                    color: #fff;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                    padding-bottom: 0.5rem;
                    margin-top: 0;
                  }
                  .prose h2 {
                    color: #f4f4f5; /* zinc-100 */
                    font-size: 1.5rem;
                  }
                  .prose h3 {
                    color: #e4e4e7; /* zinc-200 */
                    font-size: 1.1rem;
                    color: #ff003c;
                  }
                  .prose strong {
                    color: #fff;
                    font-weight: 600;
                  }
                  .prose ul {
                    margin-bottom: 1.5rem;
                    padding-left: 1.5rem;
                    list-style-type: disc;
                  }
                  .prose li {
                    margin-bottom: 0.5rem;
                  }
                  .prose blockquote {
                    border-left: 3px solid #ff003c;
                    background: rgba(255, 0, 60, 0.05);
                    padding: 1rem 1.25rem;
                    border-radius: 0 0.5rem 0.5rem 0;
                    margin: 2rem 0;
                    color: #a1a1aa;
                  }
                  .prose li::marker {
                    color: #ff003c;
                  }
                  /* Links */
                  .prose a {
                    color: #ff3366;
                    text-decoration: none;
                    border-bottom: 1px dashed rgba(255, 51, 102, 0.5);
                    transition: all 0.2s;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.25rem;
                  }
                  .prose a:hover {
                    color: #ff003c;
                    border-bottom-color: #ff003c;
                    text-shadow: 0 0 12px rgba(255, 0, 60, 0.4);
                  }
                  
                  /* Inline code */
                  .prose code {
                    color: #ff3366;
                    background: rgba(255, 51, 102, 0.1);
                    padding: 0.2rem 0.4rem;
                    border-radius: 0.25rem;
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 0.85em;
                  }
                  .prose pre {
                    background: #09090b !important;
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 0.75rem;
                    padding: 2rem;
                    overflow-x: auto;
                    margin: 2.5rem 0;
                    text-align: left;
                  }
                  .prose pre code {
                    display: inline-block;
                    text-align: left;
                    background: transparent;
                    padding: 0;
                    color: #a1a1aa;
                    font-family: 'Consolas', 'Monaco', 'Courier New', monospace !important;
                    font-size: 0.85rem;
                    line-height: 1.4;
                    letter-spacing: 0 !important;
                    white-space: pre !important;
                    text-shadow: 0 0 2px rgba(255,255,255,0.1);
                  }
                  @media (max-width: 768px) {
                    .prose pre {
                      padding: 1.25rem;
                      overflow-x: auto;
                      -webkit-overflow-scrolling: touch;
                      margin-left: 0;
                      margin-right: 0;
                      width: 100%;
                      border-radius: 0.5rem;
                    }
                    .prose pre code {
                      font-size: 7.5px;
                      line-height: 1.3;
                    }
                  }
                  .custom-scrollbar::-webkit-scrollbar {
                    width: 8px;
                  }
                  .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(255,255,255,0.02);
                  }
                  .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255,0,60,0.3);
                    border-radius: 4px;
                  }
                  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255,0,60,0.5);
                  }
                  .prose code {
                    background-color: rgba(255,255,255,0.05);
                    padding: 0.2rem 0.4rem;
                    border-radius: 0.25rem;
                    color: #ff3366;
                  }
                  .prose pre code {
                    background-color: transparent;
                    padding: 0;
                    color: #a1a1aa;
                  }
                `}</style>
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h2: ({node, ...props}) => {
                      const text = props.children?.toString() || ''
                      let Icon = null
                      
                      if (text.includes('System Architecture')) Icon = Server
                      else if (text.includes('Deployment Lifecycle')) Icon = Activity
                      else if (text.includes('Core Operational Features')) Icon = Zap
                      
                      return (
                        <h2 className="flex items-center gap-3 mt-12 mb-6 text-xl font-medium tracking-widest text-white border-b border-white/10 pb-4" {...props}>
                          {Icon && <Icon className="w-5 h-5 text-[#ff003c]" />}
                          {props.children}
                        </h2>
                      )
                    }
                  }}
                >
                  {content}
                </ReactMarkdown>
              </div>
              )}
            </div>
            
            {/* Footer gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0a0a0c] to-transparent pointer-events-none" />
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  )

  if (typeof document === 'undefined') return null
  return createPortal(modalContentNode, document.body)
}
