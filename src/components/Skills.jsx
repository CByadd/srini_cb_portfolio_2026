import { useRef, useEffect, useState, useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import portfolioData from '../data/portfolioData.json'

gsap.registerPlugin(ScrollTrigger)

const ACCENT = '#ff003c' // Red

function ParticleShapeCanvas({ shapeType, hoveredSkill, scrollProgress, activeCategoryIndex, totalPanels }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  
  const activeShape = hoveredSkill || shapeType

  // Track dynamic scroll props for the render loop without causing re-renders
  const physicsRef = useRef({ scrollProgress: 0, activeCategoryIndex: 0, totalPanels: 1 })
  const isMobileRef = useRef(window.innerWidth < 768)

  useEffect(() => {
    physicsRef.current = { scrollProgress, activeCategoryIndex, totalPanels }
  }, [scrollProgress, activeCategoryIndex, totalPanels])

  useEffect(() => {
    const handleResize = () => { isMobileRef.current = window.innerWidth < 768 }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 1. Draw Loop (Runs constantly)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let time = 0
    let isVisible = true

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting
    }, { threshold: 0 })
    observer.observe(canvas)
    
    const draw = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height)
      time += 0.02
      
      const currentParticles = particlesRef.current
      
      currentParticles.forEach(p => {
        // Skip hidden particles
        if (p.localTargetX === -1000) return

        const isMobile = isMobileRef.current
        const baseCX = isMobile ? canvas.width / 2 : canvas.width * 0.75
        
        // Calculate dynamic on-screen center based on scroll physics!
        const { scrollProgress: sp, activeCategoryIndex: aci, totalPanels: tp } = physicsRef.current
        const trackScrollX = sp * (tp - 1) * (canvas.width / 1.5) // Scaled to Canvas DPI
        const dynamicCX = baseCX + (aci * (canvas.width / 1.5) - trackScrollX)
        // On mobile: particle sits lower (38% down) to clear the header; on desktop: vertically centered
        const dynamicCY = isMobile ? canvas.height * 0.38 : canvas.height / 2
        
        // Generative noise drift for a subtle "wave" feel around the shape
        const driftX = Math.sin(time + p.speedOffset) * 6
        const driftY = Math.cos(time * 0.8 + p.speedOffset) * 6
        
        const finalTargetX = dynamicCX + p.localTargetX + driftX
        const finalTargetY = dynamicCY + p.localTargetY + driftY

        // Fast morphing transition (spring/lerp physics)
        p.x += (finalTargetX - p.x) * 0.18
        p.y += (finalTargetY - p.y) * 0.18
        
        ctx.fillStyle = p.color
        // Subtle opacity pulsing
        ctx.globalAlpha = 0.4 + Math.sin(time * 2 + p.speedOffset) * 0.4
        
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      
      animationFrameId = requestAnimationFrame(draw)
    }
    
    draw()
    
    return () => {
      cancelAnimationFrame(animationFrameId)
      observer.disconnect()
    }
  }, [])
  
  // 2. Shape Morphing (Runs when activeShape changes)
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    // Ensure canvas matches container size
    const rect = canvas.parentElement.getBoundingClientRect()
    if (rect.width === 0) return // Wait for layout
    
    canvas.width = rect.width * 1.5
    canvas.height = rect.height * 1.5
    
    const width = canvas.width
    const height = canvas.height
    
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = width
    tempCanvas.height = height
    const tCtx = tempCanvas.getContext('2d', { willReadFrequently: true })
    
    tCtx.fillStyle = 'black'
    tCtx.strokeStyle = 'black'
    
    const isMobile = isMobileRef.current
    const cx = isMobile ? width / 2 : width * 0.75
    // On mobile: shape is lower (38% down) to clear header; on desktop: vertically centered
    const cy = isMobile ? height * 0.38 : height / 2
    // Increase base mobile sizing calculation significantly
    const size = isMobile ? Math.min(width * 0.85, height * 0.5) : Math.min(width / 2, height) * 0.75
    
    // Detailed Shape Rendering
    if (activeShape === 'Globe') {
      tCtx.beginPath()
      tCtx.arc(cx, cy, size/2, 0, Math.PI*2)
      tCtx.fill()
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.lineWidth = size * 0.03
      for(let i=1; i<5; i++) {
        tCtx.beginPath()
        tCtx.ellipse(cx, cy, size/2, (size/2) * (i/5), 0, 0, Math.PI*2)
        tCtx.stroke()
      }
      for(let i=1; i<5; i++) {
        tCtx.beginPath()
        tCtx.ellipse(cx, cy, (size/2) * (i/5), size/2, 0, 0, Math.PI*2)
        tCtx.stroke()
      }
      tCtx.beginPath(); tCtx.moveTo(cx, cy - size/2); tCtx.lineTo(cx, cy + size/2); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx - size/2, cy); tCtx.lineTo(cx + size/2, cy); tCtx.stroke();
    } else if (activeShape === 'Smartphone') {
      const w = size * 0.5
      const h = size * 0.95
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.06)
      tCtx.fill()
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2 + size*0.03, cy - h/2 + size*0.08, w - size*0.06, h - size*0.16, size*0.02)
      tCtx.fill()
      tCtx.beginPath(); tCtx.roundRect(cx - size*0.08, cy - h/2 + size*0.03, size*0.16, size*0.015, size*0.01); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - size*0.15, cy - h/2 + size*0.035, size*0.015, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx, cy + h/2 - size*0.04, size*0.025, 0, Math.PI*2); tCtx.fill();
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.fillRect(cx - w/2 + size*0.06, cy - h/2 + size*0.12, w - size*0.12, size*0.2)
      tCtx.fillRect(cx - w/2 + size*0.06, cy - h/2 + size*0.35, size*0.1, size*0.1)
      tCtx.fillRect(cx - w/2 + size*0.18, cy - h/2 + size*0.35, size*0.2, size*0.02)
      tCtx.fillRect(cx - w/2 + size*0.18, cy - h/2 + size*0.39, size*0.1, size*0.02)
    } else if (activeShape === 'Monitor') {
      const w = size * 0.8
      const h = size * 0.55
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2, cy - h/2 - size*0.1, w, h, size*0.04)
      tCtx.fill()
      tCtx.fillRect(cx - size*0.08, cy + h/2 - size*0.1, size*0.16, size*0.15)
      tCtx.beginPath(); tCtx.roundRect(cx - size*0.25, cy + h/2 + size*0.05, size*0.5, size*0.04, size*0.02); tCtx.fill();
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2 + size*0.03, cy - h/2 - size*0.07, w - size*0.06, h - size*0.08, size*0.02)
      tCtx.fill()
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.fillRect(cx - w/2 + size*0.08, cy - h/2 - size*0.02, size*0.3, size*0.03)
      tCtx.fillRect(cx - w/2 + size*0.08, cy - h/2 + size*0.05, size*0.2, size*0.02)
      tCtx.fillRect(cx - w/2 + size*0.12, cy - h/2 + size*0.1, size*0.4, size*0.02)
      tCtx.fillRect(cx - w/2 + size*0.12, cy - h/2 + size*0.15, size*0.3, size*0.02)
    } else if (activeShape === 'Terminal') {
      // DevOps Infinity Symbol (∞)
      tCtx.lineWidth = size * 0.12
      tCtx.lineCap = 'round'
      tCtx.lineJoin = 'round'
      tCtx.beginPath()
      tCtx.moveTo(cx, cy)
      // Right loop
      tCtx.bezierCurveTo(cx + size*0.5, cy - size*0.5, cx + size*0.6, cy + size*0.5, cx, cy)
      // Left loop
      tCtx.bezierCurveTo(cx - size*0.5, cy - size*0.5, cx - size*0.6, cy + size*0.5, cx, cy)
      tCtx.stroke()
      
      // Cutout nodes in the infinity loop
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath(); tCtx.arc(cx + size*0.38, cy, size*0.05, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - size*0.38, cy, size*0.05, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx, cy, size*0.04, 0, Math.PI*2); tCtx.fill();
      
      // Inner source nodes
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.beginPath(); tCtx.arc(cx + size*0.38, cy, size*0.02, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - size*0.38, cy, size*0.02, 0, Math.PI*2); tCtx.fill();
    } else if (activeShape === 'Sparkles') {
      // Film Strip / Motion Graphics Slate
      const w = size * 0.9
      const h = size * 0.6
      tCtx.lineWidth = size * 0.05
      tCtx.beginPath(); tCtx.rect(cx - w/2, cy - h/2, w, h); tCtx.stroke();
      tCtx.lineWidth = size * 0.03
      // Left and right film holes
      for(let i=0; i<6; i++) {
        const yOffset = cy - h/2 + size*0.06 + i * (h / 6.5)
        tCtx.beginPath(); tCtx.rect(cx - w/2 + size*0.05, yOffset, size*0.06, size*0.04); tCtx.fill();
        tCtx.beginPath(); tCtx.rect(cx + w/2 - size*0.11, yOffset, size*0.06, size*0.04); tCtx.fill();
      }
      // Play Button in center
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.1, cy - size*0.15)
      tCtx.lineTo(cx + size*0.18, cy)
      tCtx.lineTo(cx - size*0.1, cy + size*0.15)
      tCtx.closePath()
      tCtx.fill()
    } else if (activeShape === 'Blender 3D Animation') {
      // Proper 3D Art: Subdivided Isometric Wireframe Cube + 3D Axis Gizmo
      tCtx.lineWidth = size * 0.03
      tCtx.lineJoin = 'round'
      const s = size * 0.35 // Cube size
      
      // Isometric points
      const top = {x: cx, y: cy - s}
      const bottom = {x: cx, y: cy + s}
      const left = {x: cx - s*0.866, y: cy - s*0.5}
      const right = {x: cx + s*0.866, y: cy - s*0.5}
      const center = {x: cx, y: cy}
      const botLeft = {x: cx - s*0.866, y: cy + s*0.5}
      const botRight = {x: cx + s*0.866, y: cy + s*0.5}

      // Draw standard outline faces
      tCtx.beginPath(); tCtx.moveTo(top.x, top.y); tCtx.lineTo(right.x, right.y); tCtx.lineTo(center.x, center.y); tCtx.lineTo(left.x, left.y); tCtx.closePath(); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(left.x, left.y); tCtx.lineTo(center.x, center.y); tCtx.lineTo(bottom.x, bottom.y); tCtx.lineTo(botLeft.x, botLeft.y); tCtx.closePath(); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(center.x, center.y); tCtx.lineTo(right.x, right.y); tCtx.lineTo(botRight.x, botRight.y); tCtx.lineTo(bottom.x, bottom.y); tCtx.closePath(); tCtx.stroke();
      
      // Draw subdivisions (wireframe mesh detail)
      tCtx.lineWidth = size * 0.015
      const drawCross = (p1, p2, p3, p4) => {
        tCtx.beginPath(); tCtx.moveTo((p1.x+p2.x)/2, (p1.y+p2.y)/2); tCtx.lineTo((p3.x+p4.x)/2, (p3.y+p4.y)/2); tCtx.stroke();
        tCtx.beginPath(); tCtx.moveTo((p2.x+p3.x)/2, (p2.y+p3.y)/2); tCtx.lineTo((p4.x+p1.x)/2, (p4.y+p1.y)/2); tCtx.stroke();
      }
      drawCross(top, right, center, left) // top face
      drawCross(left, center, bottom, botLeft) // left face
      drawCross(center, right, botRight, bottom) // right face
      
      // 3D Transform Gizmo (X, Y, Z arrows)
      tCtx.lineWidth = size * 0.04
      const ax = size * 0.45
      // Y axis (Up)
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx, cy - ax); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.04, cy - ax + size*0.08); tCtx.lineTo(cx, cy - ax); tCtx.lineTo(cx + size*0.04, cy - ax + size*0.08); tCtx.stroke();
      // X axis (Right/Down)
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx + ax*0.866, cy + ax*0.5); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx + ax*0.866 - size*0.08, cy + ax*0.5); tCtx.lineTo(cx + ax*0.866, cy + ax*0.5); tCtx.lineTo(cx + ax*0.866 - size*0.02, cy + ax*0.5 - size*0.08); tCtx.stroke();
      // Z axis (Left/Down)
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx - ax*0.866, cy + ax*0.5); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx - ax*0.866 + size*0.08, cy + ax*0.5); tCtx.lineTo(cx - ax*0.866, cy + ax*0.5); tCtx.lineTo(cx - ax*0.866 + size*0.02, cy + ax*0.5 - size*0.08); tCtx.stroke();
    } else if (activeShape === 'Autodesk Maya') {
      // Classic Maya 3D Camera Frustum & Rigging Bone
      tCtx.lineWidth = size * 0.03
      tCtx.lineJoin = 'round'
      
      // Camera Body & Film Reels
      tCtx.beginPath(); tCtx.rect(cx - size*0.3, cy - size*0.15, size*0.2, size*0.2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx - size*0.25, cy - size*0.2, size*0.06, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx - size*0.15, cy - size*0.2, size*0.06, 0, Math.PI*2); tCtx.stroke();
      
      // Camera Frustum (the 3D viewing pyramid projecting from lens)
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.1, cy - size*0.05); tCtx.lineTo(cx + size*0.25, cy - size*0.25);
      tCtx.moveTo(cx - size*0.1, cy + size*0.05); tCtx.lineTo(cx + size*0.25, cy + size*0.15);
      tCtx.moveTo(cx - size*0.1, cy); tCtx.lineTo(cx + size*0.35, cy - size*0.05);
      tCtx.stroke()
      
      // Front plane of frustum
      tCtx.beginPath(); tCtx.moveTo(cx + size*0.25, cy - size*0.25); tCtx.lineTo(cx + size*0.25, cy + size*0.15); tCtx.stroke();
      
      // Classic Maya rigging bone (joint) floating below
      const jx = cx, jy = cy + size*0.3
      tCtx.beginPath(); tCtx.arc(jx - size*0.15, jy, size*0.03, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.moveTo(jx - size*0.15, jy); tCtx.lineTo(jx, jy - size*0.06); tCtx.lineTo(jx + size*0.15, jy); tCtx.lineTo(jx, jy + size*0.06); tCtx.closePath(); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(jx + size*0.15, jy, size*0.03, 0, Math.PI*2); tCtx.fill();
    } else if (activeShape === 'After Effects / Motion Graphics') {
      // Composition Layers & Keyframe Timeline
      tCtx.lineWidth = size * 0.03
      // Isometric stacked composition layers
      for (let i = 0; i < 3; i++) {
        const yOff = cy - size*0.1 + i * size*0.15
        tCtx.beginPath()
        tCtx.moveTo(cx - size*0.3, yOff)
        tCtx.lineTo(cx + size*0.1, yOff - size*0.1)
        tCtx.lineTo(cx + size*0.4, yOff + size*0.05)
        tCtx.lineTo(cx, yOff + size*0.15)
        tCtx.closePath()
        tCtx.stroke()
      }
      // Timeline scrubber track below
      tCtx.lineWidth = size * 0.02
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.3, cy + size*0.4); tCtx.lineTo(cx + size*0.4, cy + size*0.4); tCtx.stroke();
      // Keyframe Diamonds
      const diamond = (x,y,s) => { tCtx.beginPath(); tCtx.moveTo(x,y-s); tCtx.lineTo(x+s,y); tCtx.lineTo(x,y+s); tCtx.lineTo(x-s,y); tCtx.fill(); }
      diamond(cx - size*0.1, cy + size*0.4, size*0.04)
      diamond(cx + size*0.2, cy + size*0.4, size*0.04)
      tCtx.fillRect(cx + size*0.05, cy + size*0.3, size*0.02, size*0.2) // Playhead indicator
    } else if (activeShape === 'SaaS Motion Graphics') {
      // Definitive Isometric SaaS Dashboard & Floating UI Panels
      tCtx.lineWidth = size * 0.025
      tCtx.lineJoin = 'round'
      
      // Helper to draw an isometric plane
      const drawIsoPlane = (x, y, w, h, offset) => {
        tCtx.beginPath()
        tCtx.moveTo(x, y - offset)
        tCtx.lineTo(x + w, y + w*0.5 - offset)
        tCtx.lineTo(x + w - h, y + w*0.5 + h*0.5 - offset)
        tCtx.lineTo(x - h, y + h*0.5 - offset)
        tCtx.closePath()
        tCtx.stroke()
      }
      
      // Base Dashboard Panel
      drawIsoPlane(cx - size*0.2, cy + size*0.2, size*0.6, size*0.8, 0)
      
      // Inner UI elements on base panel
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.2, cy + size*0.2); tCtx.lineTo(cx + size*0.2, cy + size*0.4); tCtx.stroke(); // Header line
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.05, cy + size*0.35); tCtx.lineTo(cx + size*0.1, cy + size*0.42); tCtx.stroke(); // Data Bar 1
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.15, cy + size*0.45); tCtx.lineTo(cx, cy + size*0.52); tCtx.stroke(); // Data Bar 2
      
      // Floating Analytics Panel (Hovering above)
      tCtx.lineWidth = size * 0.03
      drawIsoPlane(cx + size*0.05, cy, size*0.4, size*0.3, size*0.2)
      
      // Pie chart / graph inside floating panel
      tCtx.beginPath(); tCtx.ellipse(cx + size*0.2, cy - size*0.1, size*0.08, size*0.05, Math.PI/6, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.ellipse(cx + size*0.2, cy - size*0.1, size*0.08, size*0.05, Math.PI/6, 0, Math.PI); tCtx.fill();
      
      // Floating Mouse Cursor (Arrow) interacting with it
      tCtx.lineWidth = size * 0.02
      tCtx.beginPath()
      const mx = cx + size*0.35, my = cy - size*0.05
      tCtx.moveTo(mx, my)
      tCtx.lineTo(mx + size*0.15, my + size*0.1)
      tCtx.lineTo(mx + size*0.05, my + size*0.1)
      tCtx.lineTo(mx + size*0.08, my + size*0.2)
      tCtx.lineTo(mx + size*0.03, my + size*0.22)
      tCtx.lineTo(mx, my + size*0.12)
      tCtx.lineTo(mx - size*0.05, my + size*0.15)
      tCtx.closePath()
      tCtx.fill()
      tCtx.stroke()
    } else if (activeShape === 'React / Next.js') {
      tCtx.lineWidth = size * 0.04
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.45, size*0.15, 0, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.45, size*0.15, Math.PI/3, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.45, size*0.15, -Math.PI/3, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx, cy, size*0.08, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx + size*0.45, cy, size*0.04, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - size*0.22, cy - size*0.38, size*0.04, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - size*0.22, cy + size*0.38, size*0.04, 0, Math.PI*2); tCtx.fill();
    } else if (activeShape === 'Node.js / Express' || activeShape === 'Website Pentesting') {
      tCtx.lineWidth = size*0.06;
      tCtx.beginPath();
      for (let i = 0; i <= 6; i++) {
        const hx = cx + size*0.45 * Math.cos(i * Math.PI / 3)
        const hy = cy + size*0.45 * Math.sin(i * Math.PI / 3)
        if(i===0) tCtx.moveTo(hx, hy)
        else tCtx.lineTo(hx, hy)
      }
      tCtx.stroke();
      tCtx.lineWidth = size*0.02
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx + size*0.45, cy); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx - size*0.22, cy - size*0.39); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx, cy); tCtx.lineTo(cx - size*0.22, cy + size*0.39); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx, cy, size*0.08, 0, Math.PI*2); tCtx.fill();
      for (let i = 0; i < 6; i++) {
        tCtx.beginPath(); tCtx.arc(cx + size*0.45 * Math.cos(i * Math.PI / 3), cy + size*0.45 * Math.sin(i * Math.PI / 3), size*0.06, 0, Math.PI*2); tCtx.fill();
      }
    } else if (activeShape === 'Tailwind / Vanilla CSS') {
      tCtx.lineWidth = size * 0.08
      tCtx.lineCap = 'round'
      tCtx.lineJoin = 'round'
      // Left bracket
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.1, cy - size*0.3)
      tCtx.lineTo(cx - size*0.25, cy - size*0.3)
      tCtx.lineTo(cx - size*0.25, cy - size*0.05)
      tCtx.lineTo(cx - size*0.35, cy)
      tCtx.lineTo(cx - size*0.25, cy + size*0.05)
      tCtx.lineTo(cx - size*0.25, cy + size*0.3)
      tCtx.lineTo(cx - size*0.1, cy + size*0.3)
      tCtx.stroke()
      // Right bracket
      tCtx.beginPath()
      tCtx.moveTo(cx + size*0.1, cy - size*0.3)
      tCtx.lineTo(cx + size*0.25, cy - size*0.3)
      tCtx.lineTo(cx + size*0.25, cy - size*0.05)
      tCtx.lineTo(cx + size*0.35, cy)
      tCtx.lineTo(cx + size*0.25, cy + size*0.05)
      tCtx.lineTo(cx + size*0.25, cy + size*0.3)
      tCtx.lineTo(cx + size*0.1, cy + size*0.3)
      tCtx.stroke()
    } else if (activeShape === 'RESTful & GraphQL APIs' || activeShape === 'Linux (Ubuntu / Kali)') {
      const w = size * 0.5
      const h = size * 0.8
      tCtx.beginPath(); tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.04); tCtx.stroke();
      tCtx.lineWidth = size * 0.04
      for(let i=0; i<3; i++) {
        const yOffset = cy - h/2 + size*0.15 + i*size*0.25
        tCtx.beginPath(); tCtx.roundRect(cx - w/2 + size*0.05, yOffset, w - size*0.1, size*0.2, size*0.02); tCtx.stroke();
        tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.15, yOffset + size*0.1, size*0.03, 0, Math.PI*2); tCtx.fill();
        tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.25, yOffset + size*0.1, size*0.02, 0, Math.PI*2); tCtx.fill();
        tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.33, yOffset + size*0.1, size*0.02, 0, Math.PI*2); tCtx.fill();
      }
    } else if (activeShape === 'Android Java / Kotlin') {
      const w = size * 0.5
      tCtx.beginPath(); tCtx.arc(cx, cy - size*0.1, w/2, Math.PI, 0); tCtx.fill();
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath(); tCtx.arc(cx - size*0.1, cy - size*0.2, size*0.03, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx + size*0.1, cy - size*0.2, size*0.03, 0, Math.PI*2); tCtx.fill();
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.lineWidth = size*0.03; tCtx.lineCap = 'round';
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.15, cy - size*0.3); tCtx.lineTo(cx - size*0.25, cy - size*0.45); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx + size*0.15, cy - size*0.3); tCtx.lineTo(cx + size*0.25, cy - size*0.45); tCtx.stroke();
      tCtx.beginPath(); tCtx.roundRect(cx - w/2, cy - size*0.05, w, size*0.45, size*0.05); tCtx.fill();
      tCtx.beginPath(); tCtx.roundRect(cx - w/2 - size*0.12, cy - size*0.05, size*0.08, size*0.35, size*0.04); tCtx.fill();
      tCtx.beginPath(); tCtx.roundRect(cx + w/2 + size*0.04, cy - size*0.05, size*0.08, size*0.35, size*0.04); tCtx.fill();
      tCtx.beginPath(); tCtx.roundRect(cx - size*0.15, cy + size*0.35, size*0.08, size*0.15, size*0.04); tCtx.fill();
      tCtx.beginPath(); tCtx.roundRect(cx + size*0.07, cy + size*0.35, size*0.08, size*0.15, size*0.04); tCtx.fill();
    } else if (activeShape === 'Flutter Applications') {
      tCtx.lineWidth = size * 0.04
      tCtx.lineJoin = 'round'
      
      // Upper diagonal shape
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.2, cy - size*0.1)
      tCtx.lineTo(cx + size*0.1, cy - size*0.4)
      tCtx.lineTo(cx + size*0.3, cy - size*0.4)
      tCtx.lineTo(cx - size*0.05, cy - size*0.05)
      tCtx.closePath()
      tCtx.fill()

      // Lower diamond
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.1, cy + size*0.1)
      tCtx.lineTo(cx + size*0.1, cy + size*0.3)
      tCtx.lineTo(cx + size*0.3, cy + size*0.3)
      tCtx.lineTo(cx + size*0.1, cy + size*0.1)
      tCtx.closePath()
      tCtx.fill()

      // Connecting middle
      tCtx.beginPath()
      tCtx.moveTo(cx - size*0.25, cy + size*0.05)
      tCtx.lineTo(cx - size*0.05, cy + size*0.25)
      tCtx.lineTo(cx + size*0.1, cy + size*0.1)
      tCtx.lineTo(cx - size*0.1, cy - size*0.1)
      tCtx.closePath()
      tCtx.fill()
    } else if (activeShape === 'React Native Systems') {
      // Smartphone Frame
      const w = size * 0.5
      const h = size * 0.95
      tCtx.lineWidth = size * 0.04
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.06)
      tCtx.stroke()
      
      // Screen inside
      tCtx.lineWidth = size * 0.02
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2 + size*0.05, cy - h/2 + size*0.1, w - size*0.1, h - size*0.2, size*0.02)
      tCtx.stroke()
      
      // React atom in center of screen
      tCtx.lineWidth = size * 0.015
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.15, size*0.05, 0, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.15, size*0.05, Math.PI/3, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.ellipse(cx, cy, size*0.15, size*0.05, -Math.PI/3, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx, cy, size*0.025, 0, Math.PI*2); tCtx.fill();
    } else if (activeShape === 'Mobile UX Physics') {
      tCtx.lineWidth = size * 0.03
      tCtx.lineCap = 'round'
      tCtx.lineJoin = 'round'
      
      // Phone frame
      const w = size * 0.6
      const h = size * 0.8
      tCtx.beginPath()
      tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.05)
      tCtx.stroke()
      
      // Interactive element (card) pulled down (physics stretch)
      tCtx.beginPath()
      tCtx.roundRect(cx - size*0.2, cy - size*0.2, size*0.4, size*0.3, size*0.04)
      tCtx.stroke()
      
      // Spring connecting top of frame to card
      tCtx.lineWidth = size * 0.015
      tCtx.beginPath()
      tCtx.moveTo(cx, cy - h/2)
      tCtx.lineTo(cx, cy - size*0.35)
      tCtx.lineTo(cx - size*0.05, cy - size*0.3)
      tCtx.lineTo(cx + size*0.05, cy - size*0.25)
      tCtx.lineTo(cx, cy - size*0.2)
      tCtx.stroke()
      
      // Touch indicator (ripple / circle at bottom of card)
      tCtx.beginPath()
      tCtx.arc(cx, cy + size*0.1, size*0.05, 0, Math.PI*2)
      tCtx.fill()
      
      tCtx.beginPath()
      tCtx.arc(cx, cy + size*0.1, size*0.12, 0, Math.PI*2)
      tCtx.stroke()
    } else if (activeShape === 'C++ Native Desktop Apps') {
      // Native App Window GUI
      const w = size * 0.8
      const h = size * 0.6
      tCtx.lineWidth = size * 0.02
      tCtx.lineJoin = 'round'
      // Outer window
      tCtx.beginPath(); tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.04); tCtx.stroke();
      // Title bar line
      tCtx.beginPath(); tCtx.moveTo(cx - w/2, cy - h/2 + size*0.12); tCtx.lineTo(cx + w/2, cy - h/2 + size*0.12); tCtx.stroke();
      // Window controls (close, min, max)
      tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.08, cy - h/2 + size*0.06, size*0.015, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.14, cy - h/2 + size*0.06, size*0.015, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx - w/2 + size*0.20, cy - h/2 + size*0.06, size*0.015, 0, Math.PI*2); tCtx.fill();
      // Inner content (Sidebar + Main area)
      tCtx.beginPath(); tCtx.moveTo(cx - w/2 + size*0.25, cy - h/2 + size*0.12); tCtx.lineTo(cx - w/2 + size*0.25, cy + h/2); tCtx.stroke();
      // Code blocks in main area
      tCtx.fillRect(cx - w/2 + size*0.35, cy - h/2 + size*0.25, size*0.2, size*0.02)
      tCtx.fillRect(cx - w/2 + size*0.35, cy - h/2 + size*0.32, size*0.3, size*0.02)
      tCtx.fillRect(cx - w/2 + size*0.35, cy - h/2 + size*0.39, size*0.15, size*0.02)
      // Sidebar items
      tCtx.fillRect(cx - w/2 + size*0.06, cy - h/2 + size*0.25, size*0.13, size*0.015)
      tCtx.fillRect(cx - w/2 + size*0.06, cy - h/2 + size*0.32, size*0.1, size*0.015)
      tCtx.fillRect(cx - w/2 + size*0.06, cy - h/2 + size*0.39, size*0.12, size*0.015)
    } else if (activeShape === 'Memory Optimization') {
      const chipSize = size * 0.45
      tCtx.beginPath(); tCtx.roundRect(cx - chipSize/2, cy - chipSize/2, chipSize, chipSize, size*0.05); tCtx.fill();
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath(); tCtx.roundRect(cx - chipSize*0.3, cy - chipSize*0.3, chipSize*0.6, chipSize*0.6, size*0.02); tCtx.fill();
      tCtx.globalCompositeOperation = 'source-over'
      for(let i=0; i<4; i++) {
        for(let j=0; j<4; j++) {
           tCtx.beginPath(); tCtx.arc(cx - chipSize*0.2 + (chipSize*0.4/3)*i, cy - chipSize*0.2 + (chipSize*0.4/3)*j, size*0.015, 0, Math.PI*2); tCtx.fill();
        }
      }
      tCtx.lineWidth = size*0.03
      for(let i=0; i<5; i++) {
         const offset = -chipSize*0.3 + (chipSize*0.6/4)*i
         tCtx.beginPath(); tCtx.moveTo(cx + offset, cy - chipSize/2); tCtx.lineTo(cx + offset, cy - chipSize/2 - size*0.1); tCtx.stroke();
         tCtx.beginPath(); tCtx.moveTo(cx + offset, cy + chipSize/2); tCtx.lineTo(cx + offset, cy + chipSize/2 + size*0.1); tCtx.stroke();
         tCtx.beginPath(); tCtx.moveTo(cx - chipSize/2, cy + offset); tCtx.lineTo(cx - chipSize/2 - size*0.1, cy + offset); tCtx.stroke();
         tCtx.beginPath(); tCtx.moveTo(cx + chipSize/2, cy + offset); tCtx.lineTo(cx + chipSize/2 + size*0.1, cy + offset); tCtx.stroke();
      }
    } else if (activeShape === 'Win32 / Core Graphics') {
      // GPU / Graphics Card (Perfect for Core Graphics / Hardware Acceleration)
      const w = size * 0.9
      const h = size * 0.45
      tCtx.lineWidth = size * 0.03
      tCtx.lineJoin = 'round'
      
      // Main GPU shroud/board
      tCtx.beginPath(); tCtx.roundRect(cx - w/2, cy - h/2, w, h, size*0.05); tCtx.stroke();
      
      // Geometric shroud accents (cutout lines)
      tCtx.beginPath(); tCtx.moveTo(cx - w/2, cy - h/2 + size*0.1); tCtx.lineTo(cx - w/2 + size*0.1, cy - h/2); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx + w/2, cy - h/2 + size*0.1); tCtx.lineTo(cx + w/2 - size*0.1, cy - h/2); tCtx.stroke();
      
      // Left Cooling Fan
      tCtx.beginPath(); tCtx.arc(cx - size*0.22, cy, size*0.16, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx - size*0.22, cy, size*0.05, 0, Math.PI*2); tCtx.fill();
      for (let i = 0; i < 4; i++) {
        tCtx.beginPath(); tCtx.moveTo(cx - size*0.22 + Math.cos(i*Math.PI/2)*size*0.05, cy + Math.sin(i*Math.PI/2)*size*0.05); 
        tCtx.lineTo(cx - size*0.22 + Math.cos(i*Math.PI/2)*size*0.16, cy + Math.sin(i*Math.PI/2)*size*0.16); tCtx.stroke();
      }

      // Right Cooling Fan
      tCtx.beginPath(); tCtx.arc(cx + size*0.22, cy, size*0.16, 0, Math.PI*2); tCtx.stroke();
      tCtx.beginPath(); tCtx.arc(cx + size*0.22, cy, size*0.05, 0, Math.PI*2); tCtx.fill();
      for (let i = 0; i < 4; i++) {
        tCtx.beginPath(); tCtx.moveTo(cx + size*0.22 + Math.cos(i*Math.PI/2)*size*0.05, cy + Math.sin(i*Math.PI/2)*size*0.05); 
        tCtx.lineTo(cx + size*0.22 + Math.cos(i*Math.PI/2)*size*0.16, cy + Math.sin(i*Math.PI/2)*size*0.16); tCtx.stroke();
      }

      // Heatpipes (Top)
      tCtx.lineWidth = size * 0.02
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.1, cy - h/2); tCtx.lineTo(cx - size*0.1, cy - h/2 - size*0.08); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx, cy - h/2); tCtx.lineTo(cx, cy - h/2 - size*0.08); tCtx.stroke();
      tCtx.beginPath(); tCtx.moveTo(cx + size*0.1, cy - h/2); tCtx.lineTo(cx + size*0.1, cy - h/2 - size*0.08); tCtx.stroke();

      // PCIe connector (Bottom)
      tCtx.lineWidth = size * 0.03
      tCtx.beginPath(); tCtx.rect(cx - size*0.3, cy + h/2, size*0.4, size*0.08); tCtx.stroke();
      tCtx.beginPath(); tCtx.rect(cx + size*0.15, cy + h/2, size*0.15, size*0.08); tCtx.stroke();
      
      // PCIe connector pins
      tCtx.lineWidth = size * 0.015
      for(let i=0; i<8; i++) {
        const px = cx - size*0.26 + i * (size*0.32 / 7)
        tCtx.beginPath(); tCtx.moveTo(px, cy + h/2); tCtx.lineTo(px, cy + h/2 + size*0.08); tCtx.stroke();
      }
      for(let i=0; i<3; i++) {
        const px = cx + size*0.18 + i * (size*0.09 / 2)
        tCtx.beginPath(); tCtx.moveTo(px, cy + h/2); tCtx.lineTo(px, cy + h/2 + size*0.08); tCtx.stroke();
      }
    } else if (activeShape === 'DevOps (Azure / AWS)') {
      tCtx.beginPath(); tCtx.arc(cx - size*0.2, cy, size*0.2, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx + size*0.2, cy, size*0.15, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx, cy - size*0.15, size*0.25, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.roundRect(cx - size*0.3, cy - size*0.1, size*0.6, size*0.3, size*0.15); tCtx.fill();
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.beginPath(); tCtx.arc(cx - size*0.1, cy + size*0.05, size*0.04, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx + size*0.1, cy - size*0.05, size*0.05, 0, Math.PI*2); tCtx.fill();
      tCtx.beginPath(); tCtx.arc(cx, cy + size*0.1, size*0.03, 0, Math.PI*2); tCtx.fill();
      tCtx.lineWidth = size*0.015
      tCtx.beginPath(); tCtx.moveTo(cx - size*0.1, cy + size*0.05); tCtx.lineTo(cx, cy + size*0.1); tCtx.lineTo(cx + size*0.1, cy - size*0.05); tCtx.stroke();
      tCtx.globalCompositeOperation = 'source-over'
    } else {
      tCtx.beginPath(); tCtx.arc(cx, cy, size*0.4, 0, Math.PI*2); tCtx.fill();
    }
    
    const imgData = tCtx.getImageData(0, 0, width, height)
    const newTargets = []
    
    const step = 7 // Balanced density for performance and detail
    for(let y = 0; y < height; y += step) {
      for(let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4
        if (imgData.data[idx+3] > 128) {
          // Store LOCAL coordinates relative to the shape center
          newTargets.push({
            localX: x - cx, 
            localY: y - cy
          })
        }
      }
    }
    
    // Shuffle targets so particles flow randomly during morph
    for (let i = newTargets.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newTargets[i], newTargets[j]] = [newTargets[j], newTargets[i]];
    }

    const currentParticles = particlesRef.current
    
    // Morph existing particles
    currentParticles.forEach((p, i) => {
      if (i < newTargets.length) {
        p.localTargetX = newTargets[i].localX
        p.localTargetY = newTargets[i].localY
      } else {
        // Scatter away unused particles
        p.localTargetX = -1000
      }
    })
    
    // Spawn missing particles originating from the center for a smooth entrance
    for (let i = currentParticles.length; i < newTargets.length; i++) {
      currentParticles.push({
         x: width / 2 + (Math.random() - 0.5) * 100,
         y: height / 2 + (Math.random() - 0.5) * 100,
         localTargetX: newTargets[i].localX,
         localTargetY: newTargets[i].localY,
         size: Math.random() * 2 + 0.5,
         speedOffset: Math.random() * Math.PI * 2,
         color: Math.random() > 0.9 ? ACCENT : (Math.random() > 0.5 ? '#ffffff' : '#666666')
      })
    }
    
  }, [activeShape])
  
  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full object-contain pointer-events-none transition-opacity duration-200"
    />
  )
}

function SkillHoverRow({ skill, setHoveredSkill }) {
  return (
    <div 
      className="flex items-center justify-between border-b border-white/5 pb-2 md:pb-3 cursor-pointer group hover:border-red-500/30 transition-colors select-none"
      onMouseEnter={() => setHoveredSkill(skill.name)}
      onMouseLeave={() => setHoveredSkill(null)}
      onClick={() => setHoveredSkill(skill.name)}
    >
      <div className="flex items-center gap-2 md:gap-3">
        <span className="text-[10px] md:text-xs font-mono text-red-500/50 group-hover:text-red-500 transition-colors">[{skill.hex}]</span>
        <span className="text-base md:text-lg text-zinc-300 font-medium group-hover:text-white transition-colors">{skill.name}</span>
      </div>
      <span className="text-[10px] md:text-xs font-mono tracking-widest text-zinc-600 group-hover:text-zinc-400 transition-colors">PRT:{skill.port}</span>
    </div>
  )
}

export default function Skills() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0)
  const [globalHoveredSkill, setGlobalHoveredSkill] = useState(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  
  const categories = portfolioData.skillCategories

  // Clear hovered skill (reset shape) when scrolling to a new category panel
  useEffect(() => {
    setGlobalHoveredSkill(null)
  }, [activeCategoryIndex])

  // Setup GSAP
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const totalPanels = categories.length
      
      const pauseDuration = 0.3 // Shorter pause duration at the end
      const isMobile = window.innerWidth < 768;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: isMobile ? "top top" : "center center",
          pin: true,
          scrub: 0.02, // Near instant scrub delay so visual panels snap instantly
          snap: { 
            snapTo: "labels",
            duration: 0.3, // Smooth duration so it doesn't instantly teleport and fight touch
            delay: 0.1, // Wait for touch momentum to finish before snapping
            ease: "power1.inOut" // Smooth easing
          },
          end: () => `+=${window.innerWidth < 768 ? window.innerHeight * totalPanels * 1.5 : window.innerWidth * (totalPanels + pauseDuration)}`, // Longer scroll distance on mobile for a 'stronger' anchor
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Moving takes totalPanels - 1. Pause takes pauseDuration.
            const moveRatio = (totalPanels - 1) / (totalPanels - 1 + pauseDuration)
            const movingProgress = Math.min(1, self.progress / moveRatio)
            
            // Trigger the active category index when the next panel is 80% into place
            const rawProgress = movingProgress * (totalPanels - 1)
            const index = Math.floor(rawProgress + 0.2)
            setActiveCategoryIndex(Math.max(0, Math.min(totalPanels - 1, index)))
            setScrollProgress(movingProgress)
          }
        }
      })
      
      // Build the timeline with explicit labels for rock-solid snapping
      gsap.set(trackRef.current, { x: 0 })
      
      for (let i = 0; i < totalPanels; i++) {
        tl.addLabel(`panel-${i}`, i)
        if (i < totalPanels - 1) {
          tl.to(trackRef.current, {
            x: `-${(i + 1) * 100}vw`,
            ease: 'none',
            duration: 1
          }, i) // Start exactly at label i
        }
      }
      
      // Add a much shorter dummy pause at the end so it doesn't linger too long!
      tl.to({}, { duration: pauseDuration }, totalPanels - 1)
      tl.addLabel(`end`, totalPanels - 1 + pauseDuration)
    }, sectionRef)
    
    return () => ctx.revert()
  }, [categories.length])

  // Titles mapping to match the image style (split into two lines)
  const formatTitle = (title) => {
    const parts = title.split(' ')
    const firstPart = parts[0]
    const secondPart = parts.slice(1).join(' ')
    return { firstPart, secondPart }
  }

  return (
    <section 
      id="skills" 
      ref={sectionRef} 
      className="relative h-[100dvh] w-full bg-black flex items-center z-20"
      style={{ overflow: 'hidden', boxShadow: '0 -20vh 0 0 black, 0 20vh 0 0 black' }}
    >
      {/* Header fixed to the top left of the pinned section */}
      <div className="absolute top-8 md:top-12 left-0 w-full z-50 pointer-events-none px-6 md:px-24">
        <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-3 md:gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full" style={{ background: ACCENT, boxShadow: `0 0 8px ${ACCENT}, 0 0 20px rgba(255, 0, 60, 0.3)`, animation: 'dot-pulse 2s ease-in-out infinite' }} />
              <span className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase" style={{ fontFamily: 'var(--font-mono)' }}>03 / Core Competencies</span>
            </div>
            <h2 className="text-4xl md:text-[64px] font-black leading-none tracking-tight uppercase text-white m-0" style={{ fontFamily: 'var(--font-display)' }}>
              Sk<span className="neon-text-subtle" style={{ color: ACCENT }}>ills</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Global Particle Canvas pinned for seamless full-screen scroll morphing */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
        <ParticleShapeCanvas 
          shapeType={categories[activeCategoryIndex].icon} 
          hoveredSkill={globalHoveredSkill} 
          scrollProgress={scrollProgress}
          activeCategoryIndex={activeCategoryIndex}
          totalPanels={categories.length}
        />
        {/* Subtle target crosshairs behind canvas on the right side */}
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full flex items-center justify-center pointer-events-none opacity-20">
           <div className="w-full h-[1px] bg-red-500/30 absolute top-1/2" />
           <div className="h-full w-[1px] bg-red-500/30 absolute left-1/2" />
           <div className="w-[60vh] h-[60vh] border border-red-500/20 rounded-full absolute" />
        </div>
      </div>

      <div 
        ref={trackRef}
        className="skills-track flex h-full will-change-transform z-10"
        style={{ width: `${categories.length * 100}vw` }}
      >
        {categories.map((cat, idx) => {
          const { firstPart, secondPart } = formatTitle(cat.title)
          
          return (
            <div 
              key={idx} 
              className="skill-panel w-screen h-[100dvh] flex-shrink-0 flex items-start md:items-center justify-center px-6 md:px-24 pointer-events-none"
            >
              {/* Mobile: column layout — particle sits top via canvas, text content bottom half */}
              {/* Desktop: row layout — text left, particle right */}
              <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-end md:justify-between gap-4 md:gap-12 h-full pb-10 md:pt-0 md:pb-0 md:py-24">
                
                {/* Text & Skills Data */}
                <div className="w-full md:w-1/2 flex flex-col justify-end md:justify-center z-10 relative pointer-events-auto pb-4 md:pb-0 md:pt-28 mt-auto md:mt-0">
                  <span className="text-[10px] md:text-xs font-mono tracking-[0.2em] text-red-500 uppercase mb-2 md:mb-4 block">
                    MODULE 0{idx + 1} // {cat.icon.toUpperCase()} SYSTEM
                  </span>
                  
                  <h2 className="text-4xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.85] tracking-tight mb-4 md:mb-8" style={{ fontFamily: 'var(--font-display)' }}>
                    <span className="text-white block">{firstPart}</span>
                    <span className="text-transparent bg-clip-text block transition-all duration-200" style={{ WebkitTextStroke: '2px var(--accent)', backgroundImage: globalHoveredSkill ? 'linear-gradient(to bottom, #ffffff, #aaaaaa)' : 'linear-gradient(to bottom, var(--accent), var(--accent-dark))' }}>
                      {globalHoveredSkill ? 'ANALYZING' : (secondPart || "SYSTEMS")}
                    </span>
                  </h2>
                  
                  <div className="space-y-2 md:space-y-4 max-w-md relative z-20">
                    {cat.skills.map((skill, sIdx) => (
                      <SkillHoverRow 
                        key={sIdx} 
                        skill={skill} 
                        setHoveredSkill={setGlobalHoveredSkill} 
                      />
                    ))}
                  </div>
                </div>

                {/* Right Side Spacer — desktop only */}
                <div className="w-full md:w-1/2 hidden md:block"></div>
                
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Global scan line overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] z-50" />
      <div className="absolute inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(255,255,255,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px]" />
    </section>
  )
}
