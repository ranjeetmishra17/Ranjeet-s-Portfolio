import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight,
  ArrowUpRight,
  ArrowRight,
  Play,
  Menu,
  X,
  Instagram,
  Mail,
  Check,
  Copy,
  Video
} from 'lucide-react'
import ranjeetPortrait from './Ranjeet.png'
import './styles.css'

// Set SHOW_SHOWREEL to true once your Showreel Vimeo link is ready
const SHOW_SHOWREEL = false
const SHOWREEL_VIMEO_URL = 'https://vimeo.com/1243506702?fl=ip&fe=ec'

function getVimeoId(input) {
  if (!input) return null
  const trimmed = String(input).trim()
  const match = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  return match ? match[1] : (/^\d+$/.test(trimmed) ? trimmed : null)
}

function getVimeoEmbedUrl(input) {
  if (!input) return ''
  const trimmed = String(input).trim()

  // Extract numeric video ID and optional unlisted privacy hash
  const match = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/([a-zA-Z0-9]+))?/)
  const rawId = match ? match[1] : (/^\d+$/.test(trimmed) ? trimmed : null)
  if (!rawId) return ''

  let hash = match?.[2] || ''
  if (!hash && trimmed.includes('?')) {
    try {
      const parsed = new URL(trimmed)
      hash = parsed.searchParams.get('h') || ''
    } catch {
      // ignore malformed query string
    }
  }

  const params = new URLSearchParams({
    autoplay: '1',
    title: '0',
    byline: '0',
    portrait: '0',
    color: '818B5B',
    dnt: '1'
  })
  if (hash) params.set('h', hash)

  return `https://player.vimeo.com/video/${rawId}?${params.toString()}`
}

function useVimeoMeta(vimeoUrl, fallbackImage, defaultAspect = '16:9') {
  const [meta, setMeta] = useState({
    thumbnail: fallbackImage,
    aspect: defaultAspect
  })

  useEffect(() => {
    setMeta({ thumbnail: fallbackImage, aspect: defaultAspect })
    const id = getVimeoId(vimeoUrl)
    if (!id) return

    let cancelled = false
    fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data) return
        const hiRes = data.thumbnail_url
          ? data.thumbnail_url.replace(/_\d+x\d+(\.\w+)?$/, '_1280x720$1')
          : fallbackImage
        const detectedAspect =
          data.width && data.height
            ? data.width < data.height
              ? '9:16'
              : '16:9'
            : defaultAspect
        setMeta({ thumbnail: hiRes, aspect: detectedAspect })
      })
      .catch(() => {
        // Keep fallback metadata if oEmbed is unavailable
      })

    return () => {
      cancelled = true
    }
  }, [vimeoUrl, fallbackImage, defaultAspect])

  return meta
}

const workSections = [
  {
    id: 'talking-heads',
    title: 'Talking Heads',
    aspect: '9:16',
    items: [
      {
        number: '01',
        category: 'TALKING HEADS',
        title: 'Talking Head 01',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
        description: 'Fast-paced talking head edit with clean J-cuts, dynamic framing, and subtle motion accents.',
        tools: 'After Effects · Premiere Pro',
        duration: '00:45',
        vimeoUrl: 'https://vimeo.com/1243506866?fl=ip&fe=ec'
      },
      {
        number: '02',
        category: 'TALKING HEADS',
        title: 'Talking Head 02',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85',
        description: 'Tightly edited vertical commentary with clean typography and rhythmic transitions.',
        tools: 'Premiere Pro · After Effects',
        duration: '00:50',
        vimeoUrl: 'https://vimeo.com/1243506894?fl=ip&fe=ec'
      },
      {
        number: '03',
        category: 'TALKING HEADS',
        title: 'Talking Head 03',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85',
        description: 'Creator-led vertical edit balanced with sound design and kinetic callouts.',
        tools: 'Premiere Pro · DaVinci Resolve',
        duration: '00:46',
        vimeoUrl: 'https://vimeo.com/1243506929?fl=ip&fe=ec'
      },
      {
        number: '04',
        category: 'TALKING HEADS',
        title: 'Talking Head 04',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=900&q=85',
        description: 'Punchy short-form monologue edit crafted for high completion rates.',
        tools: 'Premiere Pro · Izotope RX',
        duration: '00:44',
        vimeoUrl: 'https://vimeo.com/1243506770?fl=ip&fe=ec'
      }
    ]
  },
  {
    id: 'podcast-teaser',
    title: 'Podcast Teaser',
    aspect: '9:16',
    items: [
      {
        number: '05',
        category: 'PODCAST TEASER',
        title: 'Podcast Teaser 01',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?auto=format&fit=crop&w=900&q=85',
        description: 'High-retention podcast teaser cut with sharp conversational pacing and clean subtitle rhythm.',
        tools: 'Premiere Pro · DaVinci Resolve',
        duration: '00:55',
        vimeoUrl: 'https://vimeo.com/1243506704?fl=ip&fe=ec'
      },
      {
        number: '06',
        category: 'PODCAST TEASER',
        title: 'Podcast Teaser 02',
        year: '2026',
        aspect: '9:16',
        image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=85',
        description: 'Hook-driven vertical podcast clip engineered for immediate viewer retention.',
        tools: 'Premiere Pro · Izotope RX',
        duration: '00:48',
        vimeoUrl: 'https://vimeo.com/1250846191?fl=ip&fe=ec'
      }
    ]
  },
  {
    id: 'brand-videos',
    title: 'Brand Videos',
    aspect: '16:9',
    items: [
      {
        number: '07',
        category: 'BRAND VIDEOS',
        title: 'Brand Film 01',
        year: '2026',
        aspect: '16:9',
        image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1400&q=85',
        description: 'Mood-led cinematic brand narrative crafted with 24fps cadence and tactile sound design.',
        tools: 'DaVinci Resolve Studio · Pro Tools',
        duration: '01:30',
        vimeoUrl: 'https://vimeo.com/1243506702?fl=ip&fe=ec'
      },
      {
        number: '08',
        category: 'BRAND VIDEOS',
        title: 'Brand Film 02',
        year: '2026',
        aspect: '16:9',
        image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=85',
        description: 'Commercial brand piece balancing editorial restraint with rhythmic visual storytelling.',
        tools: 'Premiere Pro · DaVinci Resolve',
        duration: '01:15',
        vimeoUrl: 'https://vimeo.com/1243506703?fl=ip&fe=ec'
      }
    ]
  },
  {
    id: 'ai-videos',
    title: 'AI Videos',
    aspect: '16:9',
    items: [
      {
        number: '09',
        category: 'AI VIDEOS',
        title: 'AI Visual Film 01',
        year: '2026',
        aspect: '16:9',
        image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=85',
        description: 'AI-assisted visual storytelling blending generative sequences with editorial pacing and grade.',
        tools: 'Premiere Pro · After Effects · DaVinci Resolve',
        duration: '01:10',
        vimeoUrl: 'https://vimeo.com/1250846310?share=copy&fl=sv&fe=ci'
      }
    ]
  }
]

// Running 24FPS SMPTE Timecode
function useSMPTETimecode() {
  const [timecode, setTimecode] = useState('00:01:24:18')

  useEffect(() => {
    let frame = 18
    let seconds = 24
    let minutes = 1
    const hours = 0

    const interval = setInterval(() => {
      frame++
      if (frame >= 24) {
        frame = 0
        seconds++
        if (seconds >= 60) {
          seconds = 0
          minutes++
        }
      }
      const pad = (n) => String(n).padStart(2, '0')
      setTimecode(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frame)}`)
    }, 1000 / 24)

    return () => clearInterval(interval)
  }, [])

  return timecode
}

function Header({ onOpenReel }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header animate-fade">
      <a className="wordmark" href="#top" onClick={close}>
        <span>ranjeet.</span>
      </a>

      {/* Thin horizontal divider extending from logo toward navigation */}
      <div className="header-divider-line" aria-hidden="true" />

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? (
          <X size={20} />
        ) : (
          <span className="minimal-menu-icon" aria-hidden="true">
            <span className="menu-bar" />
            <span className="menu-bar" />
          </span>
        )}
      </button>

      <nav className={open ? 'nav nav-open' : 'nav'}>
        <a href="#about" onClick={close}>About</a>
        <a href="#work" onClick={close}>Selected Work</a>
        {SHOW_SHOWREEL && (
          <button
            className="nav-link-btn"
            onClick={() => { close(); onOpenReel(); }}
          >
            Showreel
          </button>
        )}
        <a href="#contact" onClick={close}>Contact</a>
        <a className="nav-cta" href="mailto:hello@ranjeetmishra.works">
          Let’s talk ↗
        </a>
      </nav>
    </header>
  )
}

function ProjectCard({ project, onSelect }) {
  const { thumbnail, aspect } = useVimeoMeta(project.vimeoUrl, project.image, project.aspect || '16:9')
  const isVertical = aspect === '9:16'
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rx = ((0.5 - y) * 6).toFixed(2)
    const ry = ((x - 0.5) * 6).toFixed(2)
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${rx}deg`)
    el.style.setProperty('--ry', `${ry}deg`)
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect({ ...project, aspect })
    }
  }

  return (
    <article
      ref={cardRef}
      className={`project-card ${isVertical ? 'aspect-9-16' : 'aspect-16-9'}`}
      onClick={() => onSelect({ ...project, aspect })}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Play ${project.title}`}
    >
      <div className="project-spotlight" aria-hidden="true" />
      <div className="project-image-box">
        <img src={thumbnail} alt={project.title} loading="lazy" />
        <div className="image-overlay" />
        <span className="play-button" aria-hidden="true">
          <Play size={15} fill="currentColor" style={{ marginLeft: 2 }} />
        </span>
      </div>

      <div className="project-meta-minimal">
        <h3>{project.title}</h3>
        <span className="project-detail-inline">{project.duration} · {project.year}</span>
      </div>
    </article>
  )
}

function CinemaModal({ project, onClose }) {
  const [iframeLoaded, setIframeLoaded] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const title = project?.title || '2026 Director Showreel'
  const category = project?.category || 'REEL / HIGHLIGHTS'
  const image = project?.image || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=90'
  const description = project?.description || 'A curated 75-second high-density edit showcasing commercial brand films, creator documentary formats, and retention-engineered visual storytelling.'
  const tools = project?.tools || 'DaVinci Resolve Studio · Premiere Pro · After Effects · Dehancer Pro'
  const vimeoUrl = project?.vimeoUrl || SHOWREEL_VIMEO_URL
  const embedUrl = getVimeoEmbedUrl(vimeoUrl)
  const { thumbnail: posterImage, aspect } = useVimeoMeta(vimeoUrl, image, project?.aspect || '16:9')
  const isVerticalModal = aspect === '9:16'

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-cinema-box"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-top-bar">
          <div className="modal-film-title">
            {title} <span>/ {category}</span>
          </div>
          <div className="modal-top-actions">
            {vimeoUrl && (
              <a
                href={vimeoUrl}
                target="_blank"
                rel="noreferrer"
                className="modal-external-link"
              >
                Vimeo <ArrowUpRight size={13} />
              </a>
            )}
            <button
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className={`modal-screen ${isVerticalModal ? 'is-vertical' : ''}`}>
          {!iframeLoaded && (
            <img src={posterImage} alt={title} className="modal-poster-fallback" />
          )}
          {embedUrl && (
            <iframe
              key={embedUrl}
              src={embedUrl}
              className={`modal-vimeo-iframe ${iframeLoaded ? 'is-loaded' : ''}`}
              frameBorder="0"
              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
              allowFullScreen
              title={title}
              onLoad={() => setIframeLoaded(true)}
            />
          )}
        </div>

        <div className="modal-body">
          <div className="modal-desc">
            <p>{description}</p>
            <div style={{ marginTop: 20 }}>
              <a
                className="contact-button-primary"
                href={`mailto:hello@ranjeetmishra.works?subject=${encodeURIComponent(`Project Inquiry: ${title}`)}`}
              >
                Discuss a similar project <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="modal-specs">
            <div>
              <strong>PRIMARY PIPELINE</strong>
              <div>{tools}</div>
            </div>
            <div>
              <strong>COLOR & AUDIO CADENCE</strong>
              <div>Kodak 2383 Print LUT · 48kHz Stereo Master</div>
            </div>
            <div>
              <strong>EDITORIAL ROLE</strong>
              <div>Lead Editor · Sound Architecture · Color Grading</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const heroDisciplines = [
  { number: '01', label: 'NARRATIVE' },
  { number: '02', label: 'RHYTHM' },
  { number: '03', label: 'SOUND' },
  { number: '04', label: 'COLOR' }
]

// Deterministic sweeping orbital bokeh & dust stream around the camera HUD
const heroParticles = Array.from({ length: 56 }, (_, i) => {
  const t = i / 55
  // Sweeping S-curve from bottom-left (x=47, y=86) around bottom-right to top-right (x=88, y=16)
  const angle = Math.PI * (0.78 - t * 1.15)
  const rx = 24 + Math.sin(t * Math.PI) * 5
  const ry = 35
  const cx = 71
  const cy = 48
  const jitterX = ((i * 37) % 11 - 5) * 0.9
  const jitterY = ((i * 53) % 11 - 5) * 0.9
  const x = cx + Math.cos(angle) * rx + jitterX
  const y = cy + Math.sin(angle) * ry + jitterY
  const isBokeh = i % 5 === 0
  const size = isBokeh ? 6 + (i % 7) : 1.5 + (i % 4) * 0.8
  return {
    x: Number(x.toFixed(1)),
    y: Number(y.toFixed(1)),
    size,
    opacity: isBokeh ? 0.18 + (i % 3) * 0.07 : 0.35 + (i % 4) * 0.12,
    blur: isBokeh ? 2.5 : 0.4,
    delay: `${((i * 0.31) % 3.5).toFixed(2)}s`,
    dur: `${(6.5 + (i % 5) * 0.9).toFixed(1)}s`
  }
})

const lensTicks = Array.from({ length: 72 }, (_, i) => i)

function AnimatedStatNumber({ target, padZero = false, duration = 1200, suffix = '' }) {
  const [value, setValue] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const elRef = useRef(null)

  useEffect(() => {
    const node = elRef.current
    if (!node) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setValue(target)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target])

  useEffect(() => {
    if (!hasStarted) return
    let frameId = null
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [hasStarted, target, duration])

  const formatted = padZero ? String(value).padStart(2, '0') : String(value)

  return (
    <div ref={elRef} className="stat-num">
      {formatted}
      {suffix && <span>{suffix}</span>}
    </div>
  )
}

function App() {
  const [modalItem, setModalItem] = useState(null)
  const [activeWorkTab, setActiveWorkTab] = useState(workSections[0].id)
  const [copied, setCopied] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0, pctX: 72, pctY: 46 })
  const timecode = useSMPTETimecode()

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const rx = (e.clientX - rect.left) / rect.width
    const ry = (e.clientY - rect.top) / rect.height
    const nx = (rx - 0.5) * 2
    const ny = (ry - 0.5) * 2
    setMouseOffset({
      x: nx * 14,
      y: ny * 11,
      pctX: Math.round(rx * 100),
      pctY: Math.round(ry * 100)
    })
  }

  const resetHeroMouse = () => {
    setMouseOffset({ x: 0, y: 0, pctX: 72, pctY: 46 })
  }

  const copyEmail = () => {
    navigator.clipboard.writeText('hello@ranjeetmishra.works')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  // Timeline Playhead Scroll Progress
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      if (docHeight > 0) {
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / docHeight)))
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Graceful Scroll-Triggered Reveal Observer (re-triggers smoothly on scroll)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            entry.target.classList.remove('is-revealed')
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -50px 0px' }
    )

    const elements = document.querySelectorAll('.reveal-fade')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Trigger Selected Work grid entrance when scrolled into view OR when switching tabs
  useEffect(() => {
    const panel = document.querySelector('.work-grid-panel')
    if (!panel) return

    const rect = panel.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      let raf2
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => panel.classList.add('is-in-view'))
      })
      return () => {
        cancelAnimationFrame(raf1)
        if (raf2) cancelAnimationFrame(raf2)
      }
    }

    const panelObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in-view')
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            entry.target.classList.remove('is-in-view')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    panelObserver.observe(panel)
    return () => panelObserver.disconnect()
  }, [activeWorkTab])

  return (
    <div id="top" className="site-wrapper">
      <div
        className="scroll-playhead-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
      <Header onOpenReel={() => setModalItem({})} />

      <main>
        {/* ==============================================================
            HERO SECTION — STRICTLY FULL VIEWPORT (100VH)
            Pure Minimal Editorial Architecture with Light Fading Grid.
        ============================================================== */}
        <section className="hero-viewport" id="hero">
          {/* ==========================================================
              DESKTOP HERO VIEW — PIXEL-ACCURATE EDITORIAL COMPOSITION
          ========================================================== */}
          <div
            className="hero-desktop-layout"
            aria-label="Hero Section"
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={resetHeroMouse}
            style={{
              '--mx': `${mouseOffset.pctX}%`,
              '--my': `${mouseOffset.pctY}%`
            }}
          >
            {/* Subtle Olive Ambient Lighting & Texture */}
            <div className="hero-ambient-light" aria-hidden="true" />

            {/* Subtle Atmospheric Bokeh Particles around Camera Interface */}
            <div className="hero-particles-layer" aria-hidden="true">
              {heroParticles.map((p, idx) => (
                <span
                  key={idx}
                  className="hero-particle"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    opacity: p.opacity,
                    filter: `blur(${p.blur}px)`,
                    animationDelay: p.delay,
                    animationDuration: p.dur
                  }}
                />
              ))}
            </div>

            {/* Centered Two-Column Stage: Left Typography + Right Camera HUD */}
            <div className="hero-desktop-stage-grid">
              {/* Left Side — Typography & CTA */}
              <div className="hero-desktop-content">
                {/* Kicker Row: VIDEO EDITOR + divider + ||||| CUT 04/04 */}
                <div className="hero-desktop-kicker-row hero-anim-1">
                  <span className="hero-desktop-kicker">VIDEO EDITOR</span>
                  <span className="hero-desktop-kicker-line hero-line-draw" />
                  <span className="hero-rhythm-cluster" aria-hidden="true">
                    <span className="hero-rhythm-bars">
                      <span /><span /><span /><span /><span />
                    </span>
                    <span className="hero-cut-counter">CUT 04/04</span>
                  </span>
                </div>

                {/* Main Headline: Ranjeet (warm white) / Mishra. (olive green) */}
                <h1 className="hero-desktop-headline">
                  <span className="headline-mask">
                    <span className="headline-first hero-anim-title-1">Ranjeet</span>
                  </span>
                  <span className="headline-mask">
                    <span className="headline-second hero-anim-title-2">Mishra<span className="headline-dot">.</span></span>
                  </span>
                </h1>

                {/* Supporting Tagline */}
                <p className="hero-desktop-tagline hero-anim-4">
                  Editing Stories,<br />
                  One Frame at a Time.
                </p>

                {/* CTA Row: Play Showreel + Explore My Work */}
                <div className="hero-desktop-cta-row hero-anim-5">
                  {SHOW_SHOWREEL && (
                    <button
                      type="button"
                      className="hero-play-reel-btn"
                      onClick={() => setModalItem({})}
                      aria-label="Play 2026 Director Showreel"
                    >
                      <span className="play-reel-circle">
                        <Play size={12} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                      <span className="play-reel-label">Play Showreel</span>
                    </button>
                  )}

                  <a href="#work" className="hero-explore-link">
                    <span className="explore-arrow">→</span>
                    <span>Explore My Work</span>
                  </a>
                </div>
              </div>

              {/* Right Side — Illustrated Portrait & Cinematic Camera HUD */}
              <div
                className="hero-camera-stage hero-anim-fade-only"
                style={{
                  transform: `translate3d(${mouseOffset.x * 0.6}px, ${mouseOffset.y * 0.6}px, 0)`
                }}
              >
                {/* Camera Frame Corner Brackets & Horizontal/Vertical Guide Lines */}
                <svg
                  className="camera-hud-svg"
                  viewBox="0 0 540 540"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Outer Square Viewfinder Corner Brackets */}
                  <path d="M 32 76 L 32 32 L 76 32" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                  <path d="M 464 32 L 508 32 L 508 76" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                  <path d="M 32 464 L 32 508 L 76 508" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                  <path d="M 464 508 L 508 508 L 508 464" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />

                  {/* Upper-Right Minimal Battery Icon */}
                  <g transform="translate(464, 52)" opacity="0.55">
                    <rect x="0" y="0" width="22" height="11" rx="1.5" stroke="#818B5B" strokeWidth="1" />
                    <rect x="22" y="3" width="2.5" height="5" fill="#818B5B" />
                    <rect x="2.5" y="2.5" width="12" height="6" fill="#818B5B" opacity="0.7" />
                  </g>

                  {/* Thin Horizontal & Vertical Camera Guide Lines */}
                  <line x1="0" y1="270" x2="540" y2="270" stroke="rgba(241, 240, 233, 0.08)" strokeWidth="1" />
                  <line x1="270" y1="0" x2="270" y2="540" stroke="rgba(241, 240, 233, 0.07)" strokeWidth="1" />

                  {/* Subtle Audio Waveform Trace on Right Axis */}
                  <path
                    d="M 395 270 L 410 270 L 415 262 L 420 278 L 425 258 L 430 282 L 435 264 L 440 276 L 445 266 L 450 273 L 455 270 L 540 270"
                    stroke="rgba(129, 139, 91, 0.35)"
                    strokeWidth="1"
                    fill="none"
                  />

                  {/* Top & Bottom Calibration Triangles */}
                  <polygon points="270,58 265,50 275,50" fill="rgba(241, 240, 233, 0.45)" />
                  <polygon points="270,482 265,490 275,490" fill="rgba(241, 240, 233, 0.45)" />

                  {/* Main Thin Circular Olive Outline */}
                  <circle
                    cx="270"
                    cy="270"
                    r="196"
                    stroke="rgba(129, 139, 91, 0.42)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="270"
                    cy="270"
                    r="172"
                    stroke="rgba(241, 240, 233, 0.14)"
                    strokeWidth="1"
                  />

                  {/* Rotating Radial Tick Marks Ring */}
                  <g className="camera-ticks-ring">
                    {lensTicks.map((tick) => {
                      const angle = tick * 5
                      const isMajor = tick % 6 === 0
                      const r1 = isMajor ? 178 : 183
                      const r2 = 191
                      return (
                        <line
                          key={tick}
                          x1="270"
                          y1={270 - r1}
                          x2="270"
                          y2={270 - r2}
                          stroke={isMajor ? 'rgba(129, 139, 91, 0.65)' : 'rgba(241, 240, 233, 0.22)'}
                          strokeWidth="1"
                          transform={`rotate(${angle} 270 270)`}
                        />
                      )
                    })}
                  </g>
                </svg>

                {/* Timestamps around the circular ring */}
                <span className="hud-timestamp hud-ts-top" aria-hidden="true">{timecode}</span>
                <span className="hud-timestamp hud-ts-left" aria-hidden="true">{timecode}</span>
                <span className="hud-timestamp hud-ts-bottom" aria-hidden="true">{timecode}</span>

                {/* Small PLAY indicator beside the portrait */}
                <button
                  type="button"
                  className="hud-play-circle-badge"
                  onClick={() => setModalItem({})}
                  aria-label="Play Showreel"
                >
                  <span>PLAY</span>
                </button>

                {/* Centered Illustrated Portrait */}
                <div className="hero-portrait-wrap">
                  <img
                    src={ranjeetPortrait}
                    alt="Ranjeet Mishra illustrated portrait"
                    className="hero-portrait-img"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Information Strip */}
            <div className="hero-desktop-bottom-row hero-anim-6">
              {/* Bottom-Left: Scroll Down + Camera Indicator */}
              <div className="hero-bottom-left-strip">
                <a href="#about" className="hero-scroll-down-item">
                  <span className="scroll-arrow-down" aria-hidden="true">↓</span>
                  <span>SCROLL DOWN</span>
                </a>

                <div className="hero-camera-badge" aria-hidden="true">
                  <span className="camera-badge-tick" />
                  <Video size={12} className="camera-badge-icon" />
                  <span>CAMERA</span>
                </div>
              </div>

              {/* Bottom-Right: Four Minimal Numbered Creative Principles */}
              <div className="hero-bottom-principles">
                {heroDisciplines.map((item) => (
                  <a key={item.number} href="#about" className="hero-principle-item">
                    <span className="principle-tick" aria-hidden="true" />
                    <span className="principle-num">{item.number}</span>
                    <span className="principle-label">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ==========================================================
              MOBILE HERO VIEW — RECOMPOSED CINEMATIC EDITORIAL HERO
          ========================================================== */}
          <div className="hero-mobile-visual-wrap" aria-label="Mobile Hero Section">
            {/* Subtle Olive Ambient Lighting & Restrained Particles */}
            <div className="hero-mobile-ambient" aria-hidden="true" />
            <div className="hero-mobile-particles" aria-hidden="true">
              {heroParticles.slice(0, 14).map((p, idx) => (
                <span
                  key={idx}
                  className="hero-particle"
                  style={{
                    left: `${((p.x - 42) * 1.7).toFixed(1)}%`,
                    top: `${(44 + idx * 3.6).toFixed(1)}%`,
                    width: `${Math.min(4.5, p.size)}px`,
                    height: `${Math.min(4.5, p.size)}px`,
                    opacity: p.opacity * 0.75,
                    filter: `blur(${p.blur}px)`,
                    animationDelay: p.delay,
                    animationDuration: p.dur
                  }}
                />
              ))}
            </div>

            {/* Top Editorial Content Block */}
            <div className="hero-mobile-top-block">
              {/* Kicker Row: VIDEO EDITOR + divider + cadence + CUT 04/04 */}
              <div className="hero-mobile-kicker-row hero-anim-1">
                <span className="hero-mobile-kicker">VIDEO EDITOR</span>
                <span className="hero-mobile-kicker-line hero-line-draw" />
                <span className="hero-rhythm-cluster" aria-hidden="true">
                  <span className="hero-rhythm-bars">
                    <span /><span /><span /><span /><span />
                  </span>
                  <span className="hero-cut-counter">CUT 04/04</span>
                </span>
              </div>

              {/* Main Headline: Ranjeet (white) / Mishra. (olive) */}
              <h1 className="hero-mobile-title">
                <span className="headline-mask">
                  <span className="title-first hero-anim-title-1">Ranjeet</span>
                </span>
                <span className="headline-mask">
                  <span className="title-second hero-anim-title-2">Mishra<span className="title-dot">.</span></span>
                </span>
              </h1>

              {/* Tagline */}
              <p className="hero-mobile-subtext hero-anim-4">
                Editing Stories,<br />
                One Frame at a Time.
              </p>

              {/* CTA Row: Play Showreel — Explore My Work ↗ */}
              <div className="hero-mobile-cta-row hero-anim-5">
                {SHOW_SHOWREEL && (
                  <>
                    <button
                      type="button"
                      className="hero-play-reel-btn"
                      onClick={() => setModalItem({})}
                      aria-label="Play 2026 Director Showreel"
                    >
                      <span className="play-reel-circle mobile-play-circle">
                        <Play size={11} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                      <span className="play-reel-label">Play Showreel</span>
                    </button>

                    <span className="mobile-cta-dash" aria-hidden="true" />
                  </>
                )}

                <a href="#work" className="hero-explore-link mobile-explore-link">
                  <span>Explore My Work</span>
                  <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            {/* Centerpiece: Illustrated Portrait inside Camera HUD */}
            <div className="hero-mobile-camera-stage hero-anim-fade-only">
              <svg
                className="camera-hud-svg"
                viewBox="0 0 540 540"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Outer Square Viewfinder Corner Brackets */}
                <path d="M 32 76 L 32 32 L 76 32" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                <path d="M 464 32 L 508 32 L 508 76" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                <path d="M 32 464 L 32 508 L 76 508" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />
                <path d="M 464 508 L 508 508 L 508 464" stroke="rgba(241, 240, 233, 0.22)" strokeWidth="1" />

                {/* Upper-Right Minimal Battery Icon */}
                <g transform="translate(464, 52)" opacity="0.6">
                  <rect x="0" y="0" width="22" height="11" rx="1.5" stroke="#818B5B" strokeWidth="1" />
                  <rect x="22" y="3" width="2.5" height="5" fill="#818B5B" />
                  <rect x="2.5" y="2.5" width="12" height="6" fill="#818B5B" opacity="0.7" />
                </g>

                {/* Thin Horizontal & Vertical Camera Guide Lines */}
                <line x1="0" y1="270" x2="540" y2="270" stroke="rgba(241, 240, 233, 0.08)" strokeWidth="1" />
                <line x1="270" y1="0" x2="270" y2="540" stroke="rgba(241, 240, 233, 0.07)" strokeWidth="1" />

                {/* Top & Bottom Calibration Triangles */}
                <polygon points="270,58 265,50 275,50" fill="rgba(241, 240, 233, 0.45)" />
                <polygon points="270,482 265,490 275,490" fill="rgba(241, 240, 233, 0.45)" />

                {/* Main Thin Circular Olive Outline */}
                <circle cx="270" cy="270" r="196" stroke="rgba(129, 139, 91, 0.42)" strokeWidth="1" />
                <circle cx="270" cy="270" r="172" stroke="rgba(241, 240, 233, 0.14)" strokeWidth="1" />

                {/* Rotating Radial Tick Marks Ring */}
                <g className="camera-ticks-ring">
                  {lensTicks.map((tick) => {
                    const angle = tick * 5
                    const isMajor = tick % 6 === 0
                    const r1 = isMajor ? 178 : 183
                    const r2 = 191
                    return (
                      <line
                        key={tick}
                        x1="270"
                        y1={270 - r1}
                        x2="270"
                        y2={270 - r2}
                        stroke={isMajor ? 'rgba(129, 139, 91, 0.65)' : 'rgba(241, 240, 233, 0.22)'}
                        strokeWidth="1"
                        transform={`rotate(${angle} 270 270)`}
                      />
                    )
                  })}
                </g>
              </svg>

              {/* Timestamps around the circular ring */}
              <span className="hud-timestamp hud-ts-top" aria-hidden="true">{timecode}</span>
              <span className="hud-timestamp hud-ts-left" aria-hidden="true">{timecode}</span>
              <span className="hud-timestamp hud-ts-bottom" aria-hidden="true">{timecode}</span>

              {/* Small PLAY indicator beside the portrait */}
              <button
                type="button"
                className="hud-play-circle-badge mobile-hud-play"
                onClick={() => setModalItem({})}
                aria-label="Play Showreel"
              >
                <span>PLAY</span>
              </button>

              {/* Centered Illustrated Portrait */}
              <div className="hero-portrait-wrap">
                <img
                  src={ranjeetPortrait}
                  alt="Ranjeet Mishra illustrated portrait"
                  className="hero-portrait-img"
                />
              </div>
            </div>

            {/* Bottom Strip: Vertical Scroll Indicator (Left) + 4 Creative Principles (Right) */}
            <div className="hero-mobile-bottom-row hero-anim-6">
              <a href="#about" className="hero-mobile-scroll-cue">
                <svg className="mobile-scroll-stem-arrow" width="10" height="36" viewBox="0 0 10 36" fill="none" aria-hidden="true">
                  <line x1="5" y1="0" x2="5" y2="33" stroke="currentColor" strokeWidth="1" />
                  <polyline points="1.5,29 5,34 8.5,29" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
                <span className="mobile-scroll-label">SCROLL DOWN</span>
              </a>

              <div className="hero-mobile-principles">
                {heroDisciplines.map((item) => (
                  <a key={item.number} href="#about" className="mobile-principle-item">
                    <span className="principle-tick" aria-hidden="true" />
                    <span className="principle-num">{item.number}</span>
                    <span className="principle-label">{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            ABOUT SECTION — THE EDITORIAL MANIFESTO
        ============================================================== */}
        <section className="about-section section-wrap" id="about">
          <div className="section-label-bar reveal-fade">
            <span>01 / ABOUT</span>
            <span className="section-label-line" aria-hidden="true" />
            <span>THE EDITORIAL DISCIPLINE</span>
          </div>

          <div className="about-grid reveal-fade">
            <div className="about-heading-col">
              <h2>
                Good editing<br />
                is <em>felt,</em> never noticed.
              </h2>
            </div>

            <div className="about-copy-col">
              <p className="about-lead">
                I’m Ranjeet — a freelance video editor focused on pacing, rhythm,
                and stories that hold the viewer’s attention with intention.
              </p>
              <p>
                Over the past 2+ years, I’ve collaborated with digital creators,
                Indian production agencies, and international clients, refining
                raw footage into structured, cinematic narratives.
              </p>

              <div className="about-disciplines-list">
                <span>Narrative Structure</span>
                <span>·</span>
                <span>Rhythm & Pacing</span>
                <span>·</span>
                <span>Tactile Sound Design</span>
                <span>·</span>
                <span>Color Halation</span>
              </div>
            </div>
          </div>

          {/* Minimal Stat Counters */}
          <div className="stats-strip reveal-fade">
            <div className="stat-unit">
              <AnimatedStatNumber target={2} duration={1100} suffix="+" />
              <div className="stat-lbl">YEARS ACTIVE</div>
            </div>
            <div className="stat-unit">
              <AnimatedStatNumber target={5} padZero duration={1350} suffix="+" />
              <div className="stat-lbl">INDIAN AGENCIES</div>
            </div>
            <div className="stat-unit">
              <AnimatedStatNumber target={1} padZero duration={900} />
              <div className="stat-lbl">FOCUS: THE STORY</div>
            </div>
          </div>
        </section>

        {/* ==============================================================
            SELECTED WORK — CURATED EXHIBITION
        ============================================================== */}
        <section className="work-section section-wrap" id="work">
          <div className="work-ambient-glow" aria-hidden="true" />
          <div className="section-label-bar reveal-fade">
            <span>02 / SELECTED WORK</span>
            <span className="section-label-line" aria-hidden="true" />
            <span>A CURATED ARCHIVE</span>
          </div>

          <div className="work-header reveal-fade">
            <h2>
              Made to <em>move.</em>
            </h2>
            <p>
              A selection of documentary edits, commercial brand films,
              and rhythmic short-form narratives.
            </p>
          </div>

          <div className="work-tabs reveal-fade" role="tablist" aria-label="Video categories">
            {workSections.map((section) => {
              const isActive = section.id === activeWorkTab
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`work-tab-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveWorkTab(section.id)}
                >
                  <span>{section.title}</span>
                  <span className="work-tab-ratio">{section.aspect}</span>
                </button>
              )
            })}
          </div>

          {(() => {
            const currentSection =
              workSections.find((section) => section.id === activeWorkTab) || workSections[0]
            return (
              <div
                key={currentSection.id}
                role="tabpanel"
                className={`work-grid work-grid-panel ${currentSection.aspect === '9:16' ? 'work-grid-vertical' : 'work-grid-wide'
                  }`}
              >
                {currentSection.items.map((project) => (
                  <ProjectCard
                    key={project.number}
                    project={project}
                    onSelect={(film) => setModalItem(film)}
                  />
                ))}
              </div>
            )
          })()}
        </section>

        {/* ==============================================================
            CONTACT SECTION — CLOSING EDITORIAL SPREAD
        ============================================================== */}
        <section className="contact-section section-wrap" id="contact">
          <div className="section-label-bar reveal-fade">
            <span>03 / CONTACT</span>
            <span className="section-label-line" aria-hidden="true" />
            <span>LET’S COLLABORATE</span>
          </div>

          <div className="contact-body reveal-fade">
            <p className="contact-kicker">AVAILABLE FOR COMMISSIONS</p>
            <h2 className="contact-headline">
              Let’s make<br />
              <em>something matter.</em>
            </h2>

            <div className="contact-action-row">
              <a className="hero-desktop-cta contact-circle-cta" href="mailto:hello@ranjeetmishra.works">
                <span className="cta-circle">
                  <svg className="cta-arrow-svg" width="16" height="14" viewBox="0 0 16 14" fill="none">
                    <line x1="2" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1.2" />
                    <polyline points="9,2 14,7 9,12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                </span>
                <span className="cta-label">Start a Conversation</span>
              </a>

              <button className="contact-copy-btn" onClick={copyEmail}>
                {copied ? (
                  <>
                    <Check size={13} color="var(--olive)" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>hello@ranjeetmishra.works</span>
                  </>
                )}
              </button>
            </div>

            <div className="contact-meta-footer">
              <div>
                <span className="contact-meta-label">LOCATION</span>
                <p>India · Available Worldwide</p>
              </div>
              <div>
                <span className="contact-meta-label">DIRECT EMAIL</span>
                <a href="mailto:hello@ranjeetmishra.works">hello@ranjeetmishra.works</a>
              </div>
              <div>
                <span className="contact-meta-label">INSTAGRAM</span>
                <a href="https://instagram.com/ranberrycuts" target="_blank" rel="noreferrer">
                  @ranberrycuts
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer reveal-fade">
        <div className="footer-content section-wrap">
          <div className="footer-top-row">
            <div className="footer-brand-col">
              <a className="wordmark footer-wordmark" href="#top">
                ranjeet<span>.</span>
              </a>
              <span className="footer-role-tag">Video Editor · Visual Storyteller</span>
            </div>

            <a href="#top" className="footer-top-btn" aria-label="Back to top">
              <span className="footer-top-label">BACK TO TOP</span>
              <span className="footer-top-circle">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <line x1="7" y1="12" x2="7" y2="2" stroke="currentColor" strokeWidth="1.2" />
                  <polyline points="2.5,6.5 7,2 11.5,6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </span>
            </a>
          </div>

          <div className="footer-bottom-row">
            <span>© 2026 RANJEET MISHRA</span>
            <span className="footer-colophon-right">INDIA · WORLDWIDE</span>
          </div>
        </div>
      </footer>

      {/* CINEMA MODAL */}
      {modalItem && (
        <CinemaModal
          project={modalItem.title ? modalItem : null}
          onClose={() => setModalItem(null)}
        />
      )}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
