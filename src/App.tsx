import { useEffect, useState, type ChangeEvent, type CSSProperties } from 'react'
import { Link, Route, Routes, useLocation, useSearchParams } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Download, Mail, MapPin, Menu, MessageCircle, Move3D, Pause, Phone, Play, RotateCcw, X } from 'lucide-react'
import sreevanLogo from './assets/sreevan-logo.webp'
import ProjectsPage from './components/ProjectsPage'
import ServicesPage from './components/ServicesPage'
import { SiteSettingsButton } from './components/SitePreferences'
import { SitePreferencesProvider } from './context/SitePreferencesContext'
import { siteConfig } from './config/siteConfig'
import { clients } from './data/clients'
import { useSitePreferences } from './hooks/useSitePreferences'
import './App.css'

const navItems = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Our Projects', '/projects'], ['3D Studio', '/design-studio'], ['Contact', '/contact']]

function Header() {
  const location = useLocation()
  const [menu, setMenu] = useState({ path: location.pathname, open: false })
  const open = menu.open && menu.path === location.pathname
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <Link to="/" className="brand" aria-label="Sreevan Infra Projects home">
        <img className="brand-logo" src={sreevanLogo} alt="Sreevan Infra Projects" />
      </Link>
      <motion.nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation" initial={false} animate={open ? { opacity: 1, y: 0 } : undefined}>
        {navItems.map(([label, path]) => <Link key={path} to={path} className={location.pathname === path ? 'active' : ''} onClick={() => setMenu({ path: location.pathname, open: false })}>{label}</Link>)}
      </motion.nav>
      <div className="header-actions"><SiteSettingsButton /><Link to="/quote" className="quote-link">Book Consultation <ArrowRight size={16} /></Link></div>
      <button className="menu-btn" onClick={() => setMenu({ path: location.pathname, open: !open })} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
  )
}

type RoomType = 'Living room' | 'Bedroom' | 'Kitchen' | 'Office' | 'Exterior villa'

type StudioPhoto = {
  title: string
  image: string
  alt: string
  roomType: RoomType
}

const studioPhotos: Record<RoomType, StudioPhoto[]> = {
  'Living room': [
    { title: 'Open-plan living & staircase', image: '/images/interior-open-plan-living.jpg', alt: 'Open-plan modern living room with floating wood and glass staircase', roomType: 'Living room' },
    { title: 'Wooden slat feature lounge', image: '/images/interior-slat-living-room.jpg', alt: 'Modern living room with vertical wooden slat partition and stone accent wall', roomType: 'Living room' },
    { title: 'Warm wood cove living room', image: '/images/interior-wood-cove-living.jpg', alt: 'Living room with wood-panelled cove ceiling and Venetian blinds', roomType: 'Living room' },
    { title: 'Duplex TV & stair lounge', image: '/images/interior-staircase-tv-lounge.jpg', alt: 'Duplex living room with floating wooden staircase and TV console', roomType: 'Living room' },
    { title: 'Ambient blue cove lounge', image: '/images/interior-blue-cove-lounge.jpg', alt: 'Contemporary media lounge with cool blue cove ceiling lighting', roomType: 'Living room' },
  ],
  Bedroom: [
    { title: 'Modern bedroom suite', image: '/images/bedroom-design.webp', alt: 'Contemporary bedroom with padded headboard', roomType: 'Bedroom' },
    { title: 'Warm wood cove finish', image: '/images/interior-wood-cove-living.jpg', alt: 'Warm wood ceiling and neutral wall finish reference', roomType: 'Bedroom' },
  ],
  Kitchen: [
    { title: 'Glossy modular kitchen & LED ceiling', image: '/images/modular-kitchen-gloss.jpg', alt: 'Glossy taupe modular kitchen with black Gola profiles and LED profile false ceiling', roomType: 'Kitchen' },
    { title: 'Apartment living & kitchen', image: '/images/interior-apartment-kitchen.jpg', alt: 'Contemporary open-plan apartment living room and modular kitchen', roomType: 'Kitchen' },
    { title: 'Modular island kitchen', image: '/images/modular-kitchen.webp', alt: 'Modular kitchen with island counter and integrated storage', roomType: 'Kitchen' },
  ],
  Office: [
    { title: 'Modern wood & black cafe', image: '/images/cafe-modern-wood.jpg', alt: 'Modern cafe interior with wood counters and black track lighting', roomType: 'Office' },
    { title: 'Double-height mezzanine cafe', image: '/images/cafe-mezzanine-hall.jpg', alt: 'Double-height cafe interior with stone wall and steel staircase', roomType: 'Office' },
    { title: 'Executive office lounge', image: '/images/office-interior.webp', alt: 'Contemporary office foyer with lounge seating', roomType: 'Office' },
    { title: 'Commercial interior finish', image: '/images/commercial-interior.webp', alt: 'Spacious commercial interior with layered ceiling lighting', roomType: 'Office' },
  ],
  'Exterior villa': [
    { title: 'White & gold two-storey villa', image: '/images/exterior-gold-white-villa.jpg', alt: 'Two-storey modern villa painted in white and warm gold-beige', roomType: 'Exterior villa' },
    { title: 'White renovation before & after', image: '/images/exterior-before-after-white.jpg', alt: 'Before and after white house exterior renovation', roomType: 'Exterior villa' },
    { title: 'Beige makeover before & after', image: '/images/exterior-before-after-beige.jpg', alt: 'Before and after two-storey beige and white exterior makeover', roomType: 'Exterior villa' },
    { title: 'Sage & warm brown elevation', image: '/images/exterior-sage-elevation.jpg', alt: 'Three-storey house exterior painted in sage grey, cream and brown', roomType: 'Exterior villa' },
    { title: 'White & teal modern elevation', image: '/images/exterior-teal-white.jpg', alt: 'Modern two-storey house exterior painted in white and deep teal', roomType: 'Exterior villa' },
    { title: 'Terracotta roof & cream exterior', image: '/images/exterior-terracotta-roof.jpg', alt: 'Cream exterior house with terracotta pitched roof', roomType: 'Exterior villa' },
    { title: 'Exterior colour palette guide', image: '/images/exterior-colour-palette.jpg', alt: 'Six exterior house colour palette ideas', roomType: 'Exterior villa' },
  ],
}

type StudioCanvasProps = {
  wallColor: string
  paintingOn: boolean
  floorColor: string
  furniture: string
  roomType: RoomType
  finish: string
  selectedWall: string
  lighting: string
  photoIndex: number
  setPhotoIndex: (index: number) => void
  paintStrength: number
  setPaintStrength: (value: number) => void
  resetView: () => void
}

function getLightingFilter(lighting: string): string {
  switch (lighting) {
    case 'Warm': return 'sepia(0.18) saturate(1.12) brightness(0.98)'
    case 'Cool': return 'saturate(0.92) hue-rotate(-8deg) brightness(1.03)'
    case 'Evening': return 'sepia(0.24) contrast(1.06) brightness(0.76)'
    case 'Night': return 'contrast(1.12) brightness(0.54) saturate(0.85)'
    default: return 'none'
  }
}

function StudioCanvas({ wallColor, paintingOn, roomType, finish, selectedWall, lighting, photoIndex, setPhotoIndex, paintStrength, setPaintStrength, resetView }: StudioCanvasProps) {
  const photos = studioPhotos[roomType]
  const safeIndex = photoIndex % photos.length
  const activePhoto = photos[safeIndex]
  const [splitPercent, setSplitPercent] = useState(50)
  const opacity = paintingOn ? Math.min(0.65, Math.max(0.08, (paintStrength / 100) * (finish === 'Gloss' ? 0.56 : finish === 'Satin' ? 0.48 : finish === 'Texture' ? 0.52 : 0.42))) : 0
  const blendMode: CSSProperties['mixBlendMode'] = finish === 'Gloss' ? 'soft-light' : finish === 'Satin' ? 'color' : finish === 'Texture' ? 'multiply' : 'color'
  const lightingFilter = getLightingFilter(lighting)

  const goPrev = () => setPhotoIndex((safeIndex - 1 + photos.length) % photos.length)
  const goNext = () => setPhotoIndex((safeIndex + 1) % photos.length)

  const capture = () => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = img.naturalWidth
      canvas.height = img.naturalHeight
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.filter = lightingFilter
      ctx.drawImage(img, 0, 0)
      if (paintingOn) {
        ctx.filter = 'none'
        ctx.globalAlpha = opacity
        ctx.globalCompositeOperation = blendMode === 'soft-light' ? 'soft-light' : blendMode === 'multiply' ? 'multiply' : 'color'
        ctx.fillStyle = wallColor
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
      const link = document.createElement('a')
      link.download = `sreevan-${roomType.toLowerCase().replace(/\s+/g, '-')}-preview.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
    img.src = activePhoto.image
  }

  return (
    <div className="canvas-shell studio-photo-shell">
      <div className="studio-photo-stage" style={{ filter: lightingFilter }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={activePhoto.image}
            className="studio-photo-image"
            src={activePhoto.image}
            alt={activePhoto.alt}
            initial={{ opacity: 0.2, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />
        </AnimatePresence>
        <div
          className="studio-photo-painted-layer"
          style={{ clipPath: paintingOn ? `inset(0 0 0 ${splitPercent}%)` : 'inset(0 0 0 100%)' }}
          aria-hidden="true"
        >
          <div
            className="studio-photo-tint"
            style={{ backgroundColor: wallColor, opacity, mixBlendMode: blendMode }}
          />
          {finish === 'Gloss' && paintingOn && <div className="studio-photo-sheen" />}
          {finish === 'Texture' && paintingOn && <div className="studio-photo-texture" />}
        </div>
        {paintingOn && (
          <>
            <span className="studio-badge studio-badge-before" aria-hidden="true">BEFORE</span>
            <span className="studio-badge studio-badge-after" aria-hidden="true">AFTER</span>
            <div className="studio-split-line" style={{ left: `${splitPercent}%` }} aria-hidden="true">
              <span className="studio-split-handle">↔</span>
            </div>
          </>
        )}
      </div>
      <div className="studio-photo-caption">
        <span>{roomType.toUpperCase()} · {safeIndex + 1} / {photos.length}</span>
        <strong>{activePhoto.title}</strong>
        <small>{paintingOn ? `${wallColor.toUpperCase()} · ${finish} finish · ${selectedWall} · ${paintStrength}% tint` : 'Original photo preview'}</small>
      </div>
      {photos.length > 1 && (
        <div className="studio-photo-nav">
          <button type="button" className="icon-button" onClick={goPrev} aria-label="Previous design photo"><ChevronLeft size={18} /></button>
          <button type="button" className="icon-button" onClick={goNext} aria-label="Next design photo"><ChevronRight size={18} /></button>
        </div>
      )}
      <div className="canvas-actions">
        <button className="icon-button" onClick={capture} title="Download preview" aria-label="Download preview"><Download size={18} /></button>
        <button className="icon-button" onClick={() => { setSplitPercent(50); resetView() }} title="Reset preview" aria-label="Reset preview"><RotateCcw size={18} /></button>
        <button className="icon-button" onClick={() => document.querySelector('.canvas-shell')?.requestFullscreen()} title="Fullscreen" aria-label="Fullscreen"><Move3D size={18} /></button>
      </div>
      <div className="compare compare-split">
        <div className="compare-row">
          <label className="compare-control">
            <span className="compare-label"><span>Before / After split ({splitPercent}%)</span></span>
            <input
              type="range"
              min="0"
              max="100"
              value={paintingOn ? splitPercent : 100}
              onChange={event => setSplitPercent(Number(event.target.value))}
              aria-label="Before and after split position"
            />
          </label>
          <label className="compare-control">
            <span className="compare-label"><span>Paint intensity ({paintStrength}%)</span></span>
            <input
              type="range"
              min="0"
              max="100"
              value={paintingOn ? paintStrength : 0}
              onChange={event => setPaintStrength(Number(event.target.value))}
              aria-label="Paint preview intensity"
            />
          </label>
        </div>
      </div>
    </div>
  )
}

const colors = [
  ['Ivory', '#F4F0E6'], ['Cream', '#F2E8C9'], ['Beige', '#CBBCA2'], ['Sand', '#D2B48C'],
  ['Light grey', '#BFC5C9'], ['Charcoal', '#42484D'], ['Sky blue', '#A9D6E5'], ['Navy', '#1D3557'],
  ['Sage', '#9CAF88'], ['Olive', '#767A4B'], ['Peach', '#F7C59F'], ['Terracotta', '#B66A50'],
  ['Lavender', '#B8A1C9'], ['Pastel pink', '#E9C5C5'], ['Brown', '#765D48'], ['White', '#FFFFFF'],
]

type SavedStudioDesign = {
  roomType: RoomType
  wallColor: string
  floorColor: string
  furniture: string
  finish: string
  lighting: string
  paintingOn: boolean
}

function readSavedStudioDesign(defaultRoom: RoomType): SavedStudioDesign {
  const defaults: SavedStudioDesign = { roomType: defaultRoom, wallColor: defaultRoom === 'Exterior villa' ? '#D8D5C8' : '#CBBCA2', floorColor: '#A67C52', furniture: 'Walnut', finish: 'Matte', lighting: 'Daylight', paintingOn: true }
  try {
    const saved = localStorage.getItem('sreevan-saved-design')
    if (!saved) return defaults
    const value: unknown = JSON.parse(saved)
    if (typeof value !== 'object' || value === null) return defaults
    const design = value as Partial<SavedStudioDesign>
    const roomTypes: RoomType[] = ['Living room', 'Bedroom', 'Kitchen', 'Office', 'Exterior villa']
    const finishes = ['Matte', 'Satin', 'Gloss', 'Texture']
    return {
      roomType: roomTypes.includes(design.roomType as RoomType) ? design.roomType! : defaultRoom,
      wallColor: typeof design.wallColor === 'string' && /^#[0-9a-f]{6}$/i.test(design.wallColor) ? design.wallColor : defaults.wallColor,
      floorColor: typeof design.floorColor === 'string' && /^#[0-9a-f]{6}$/i.test(design.floorColor) ? design.floorColor : defaults.floorColor,
      furniture: ['Walnut', 'Sage', 'Ivory'].includes(design.furniture ?? '') ? design.furniture! : defaults.furniture,
      finish: finishes.includes(design.finish ?? '') ? design.finish! : defaults.finish,
      lighting: ['Daylight', 'Warm', 'Cool', 'Evening', 'Night'].includes(design.lighting ?? '') ? design.lighting! : defaults.lighting,
      paintingOn: typeof design.paintingOn === 'boolean' ? design.paintingOn : defaults.paintingOn,
    }
  } catch (error) {
    console.error('Could not load the saved design.', error)
    return defaults
  }
}

function StudioPage({ title, exterior = false, office = false }: { title: string; exterior?: boolean; office?: boolean }) {
  const initialRoom: RoomType = exterior ? 'Exterior villa' : office ? 'Office' : 'Living room'
  const [savedDesign] = useState(() => readSavedStudioDesign(initialRoom))
  const [roomType, setRoomType] = useState<RoomType>(savedDesign.roomType)
  const [wallColor, setWallColor] = useState(savedDesign.wallColor)
  const [paintingOn, setPaintingOn] = useState(savedDesign.paintingOn)
  const [floorColor, setFloorColor] = useState(savedDesign.floorColor)
  const [furniture, setFurniture] = useState(savedDesign.furniture)
  const [selectedWall, setSelectedWall] = useState(savedDesign.roomType === 'Exterior villa' ? 'Exterior wall' : 'Back wall')
  const [lighting, setLighting] = useState(savedDesign.lighting)
  const [finish, setFinish] = useState(savedDesign.finish)
  const [customColor, setCustomColor] = useState(wallColor)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [paintStrength, setPaintStrength] = useState(55)
  const [saveMessage, setSaveMessage] = useState('')
  const updateCustomColor = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setCustomColor(value)
    if (/^#[0-9a-f]{6}$/i.test(value)) setWallColor(value)
  }
  const saveDesign = () => {
    try {
      localStorage.setItem('sreevan-saved-design', JSON.stringify({ roomType, wallColor, floorColor, furniture, finish, lighting, paintingOn }))
      setSaveMessage('Design saved on this device.')
    } catch (error) {
      console.error('Could not save the design.', error)
      setSaveMessage('Could not save the design on this device.')
    }
  }
  const resetDesign = () => {
    setRoomType(initialRoom)
    setWallColor(exterior ? '#D8D5C8' : '#CBBCA2')
    setCustomColor(exterior ? '#D8D5C8' : '#CBBCA2')
    setFloorColor('#A67C52')
    setFurniture('Walnut')
    setFinish('Matte')
    setLighting('Daylight')
    setPaintingOn(true)
    setSelectedWall(initialRoom === 'Exterior villa' ? 'Exterior wall' : 'Back wall')
    setPhotoIndex(0)
    setPaintStrength(55)
    try {
      localStorage.removeItem('sreevan-saved-design')
      setSaveMessage('Design reset to defaults.')
    } catch (error) {
      console.error('Could not clear the saved design.', error)
      setSaveMessage('Design reset, but the saved settings could not be cleared.')
    }
  }
  const roomPhotos = studioPhotos[roomType]

  return (
    <main className="studio-page">
      <div className="studio-head"><div><span className="eyebrow">VISUALIZATION STUDIO</span><h1>{title}</h1></div>
        <div className="studio-head-actions"><button className="studio-action" onClick={saveDesign}>Save design</button><button className="studio-action" onClick={resetDesign}>Reset design</button><button className={paintingOn ? 'paint-toggle on' : 'paint-toggle'} onClick={() => setPaintingOn(!paintingOn)}><span /> PAINTING {paintingOn ? 'ON' : 'OFF'}</button></div>
      </div>
      <div className="studio-layout">
        <aside className="studio-panel">
          <PanelSection title="Room type"><div className="segmented">{(['Living room', 'Bedroom', 'Kitchen', 'Office', 'Exterior villa'] as RoomType[]).map(room => <button key={room} className={roomType === room ? 'active' : ''} onClick={() => { setRoomType(room); setPhotoIndex(0); setSelectedWall(room === 'Exterior villa' ? 'Exterior wall' : 'Back wall') }}>{room}</button>)}</div></PanelSection>
          <PanelSection title="Real photo gallery"><div className="studio-thumbs">{roomPhotos.map((photo, index) => <button key={photo.image} type="button" className={photoIndex % roomPhotos.length === index ? 'active' : ''} onClick={() => setPhotoIndex(index)} title={photo.title} aria-label={photo.title}><img src={photo.image} alt={photo.alt} loading="lazy" /></button>)}</div></PanelSection>
          <PanelSection title="Selected surface"><div className="segmented">{(roomType === 'Exterior villa' ? ['Exterior wall', 'Pillars', 'Border', 'Gate'] : ['Front wall', 'Left wall', 'Right wall', 'Back wall', 'Ceiling']).map(wall => <button key={wall} className={selectedWall === wall ? 'active' : ''} onClick={() => setSelectedWall(wall)}>{wall}</button>)}</div></PanelSection>
          <PanelSection title="Wall colour"><div className="swatches">{colors.map(([name, value]) => <button key={name} aria-label={name} className={wallColor === value ? 'active' : ''} style={{ background: value }} onClick={() => { setWallColor(value); setCustomColor(value) }}><span>{name}</span></button>)}</div>
            <label className="custom-color">Custom <input type="color" value={customColor} onChange={updateCustomColor} /><input value={customColor} onChange={updateCustomColor} aria-label="Custom wall colour hex value" /></label>
          </PanelSection>
          <PanelSection title="Finish"><div className="segmented">{['Matte', 'Satin', 'Gloss', 'Texture'].map(f => <button key={f} className={finish === f ? 'active' : ''} onClick={() => setFinish(f)}>{f}</button>)}</div></PanelSection>
          <PanelSection title="Furniture & materials"><div className="segmented">{['Walnut', 'Sage', 'Ivory'].map(f => <button key={f} className={furniture === f ? 'active' : ''} onClick={() => setFurniture(f)}>{f}</button>)}</div><div className="floor-options">{['#A67C52', '#D1C0A8', '#7A7D73'].map(f => <button key={f} className={floorColor === f ? 'active' : ''} style={{ background: f }} onClick={() => setFloorColor(f)} aria-label="Floor finish" />)}</div></PanelSection>
          <PanelSection title="Lighting"><div className="segmented">{['Daylight', 'Warm', 'Cool', 'Evening', 'Night'].map(l => <button key={l} className={lighting === l ? 'active' : ''} onClick={() => setLighting(l)}>{l}</button>)}</div></PanelSection>
          <p className="studio-save-message" role="status" aria-live="polite">{saveMessage}</p>
        </aside>
        <section className="visual-area">
          <StudioCanvas wallColor={wallColor} paintingOn={paintingOn} floorColor={floorColor} furniture={furniture} roomType={roomType} finish={finish} selectedWall={selectedWall} lighting={lighting} photoIndex={photoIndex} setPhotoIndex={setPhotoIndex} paintStrength={paintStrength} setPaintStrength={setPaintStrength} resetView={resetDesign} />
        </section>
      </div>
    </main>
  )
}

function PanelSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="panel-section"><h3>{title}</h3>{children}</section>
}

const designSlides = [
  {
    title: 'Glossy modular kitchen & LED ceiling',
    tag: 'UPVC, PLYWOOD & FALSE CEILING',
    description: 'High-gloss modular kitchen with black Gola profiles, quartz countertop, illuminated shelving and linear LED false ceiling.',
    image: '/images/modular-kitchen-gloss.jpg',
    alt: 'Glossy taupe modular kitchen with black Gola profiles and LED profile false ceiling',
  },
  {
    title: 'Double-height mezzanine cafe',
    tag: 'CAFE SETUPS & FABRICATION',
    description: 'Turnkey cafe combining MS/SS mezzanine structure, stone feature wall, timber counter and halo globe chandeliers.',
    image: '/images/cafe-mezzanine-hall.jpg',
    alt: 'Double-height cafe interior with stone feature wall and black steel mezzanine staircase',
  },
  {
    title: 'Modern wood & black cafe',
    tag: 'CAFE SETUPS',
    description: 'Custom coffee counter, light oak seating, black track lights and warm backlit display shelving.',
    image: '/images/cafe-modern-wood.jpg',
    alt: 'Modern wood and black cafe interior with geometric pendant lighting',
  },
  {
    title: 'Open-plan living & staircase',
    tag: 'LIVING & DINING',
    description: 'Bright open-plan living space with floating timber staircase, glass balustrade and warm recessed lighting.',
    image: '/images/interior-open-plan-living.jpg',
    alt: 'Bright open-plan modern living room with floating wood and glass staircase',
  },
  {
    title: 'Wooden slat feature lounge',
    tag: 'FEATURE INTERIORS',
    description: 'Vertical timber slat partition, natural stone accent wall, sculptural bronze art and marble coffee table.',
    image: '/images/interior-slat-living-room.jpg',
    alt: 'Modern living room with vertical wooden slat partition and stone accent wall',
  },
  {
    title: 'Apartment living & kitchen',
    tag: 'MODULAR KITCHEN',
    description: 'Compact contemporary living room paired with an L-shaped modular kitchen and glossy stretch ceiling.',
    image: '/images/interior-apartment-kitchen.jpg',
    alt: 'Contemporary apartment living room and modular kitchen with recessed lighting',
  },
  {
    title: 'Warm wood cove living room',
    tag: 'CEILING & LIGHTING',
    description: 'Timber-lined cove ceiling lighting, charcoal accent wall, built-in bookshelf and wide-plank flooring.',
    image: '/images/interior-wood-cove-living.jpg',
    alt: 'Rustic-modern living room with wood-panelled cove ceiling and Venetian blinds',
  },
  {
    title: 'Duplex TV & stair lounge',
    tag: 'DUPLEX DESIGN',
    description: 'Balanced duplex living layout connecting the floating staircase, kitchen island and full-width media wall.',
    image: '/images/interior-staircase-tv-lounge.jpg',
    alt: 'Duplex living room with floating wooden staircase and long wall-mounted media unit',
  },
  {
    title: 'Ambient blue cove lounge',
    tag: 'LOUNGE FINISHES',
    description: 'Layered cove lighting, wall-mounted TV console and bold accent seating for modern entertaining.',
    image: '/images/interior-blue-cove-lounge.jpg',
    alt: 'Contemporary media lounge with cool blue cove ceiling lighting and wall-mounted TV unit',
  },
]

function ConstructionShowcase() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const { preferences } = useSitePreferences()
  const reduceMotion = preferences.motion === 'reduced'
  const activeSlide = designSlides[activeIndex]

  useEffect(() => {
    if (isPaused || reduceMotion) return
    const timer = window.setInterval(() => {
      setActiveIndex(current => (current + 1) % designSlides.length)
    }, 4500)
    return () => window.clearInterval(timer)
  }, [isPaused, reduceMotion])

  const goPrev = () => setActiveIndex(current => (current - 1 + designSlides.length) % designSlides.length)
  const goNext = () => setActiveIndex(current => (current + 1) % designSlides.length)

  return (
    <section className="construction-section section" aria-labelledby="construction-title">
      <div className="construction-copy">
        <span className="eyebrow">REAL DESIGNS IN MOTION</span>
        <h2 id="construction-title">See how a space<br />comes <em>together.</em></h2>
        <p>Browse our real interior designs in motion. Use the controls or select a space below to explore every finish, lighting detail and layout.</p>
        <div className="construction-stage">
          <span>DESIGN {String(activeIndex + 1).padStart(2, '0')} / {String(designSlides.length).padStart(2, '0')} · {activeSlide.tag}</span>
          <strong>{activeSlide.title}</strong>
        </div>
        <label className="construction-range">Design showcase
          <input
            type="range"
            min="1"
            max={designSlides.length}
            step="1"
            value={activeIndex + 1}
            onChange={event => setActiveIndex(Number(event.target.value) - 1)}
            aria-valuetext={`${activeIndex + 1}: ${activeSlide.title}`}
          />
        </label>
        <ol className="construction-steps">
          {designSlides.map((slide, index) => (
            <li key={slide.title} className={activeIndex === index ? 'active' : ''}>
              <button onClick={() => setActiveIndex(index)} aria-current={activeIndex === index ? 'step' : undefined}>
                {slide.title}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div
        className="design-reel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.image}
            className={reduceMotion ? 'design-reel-image' : 'design-reel-image moving'}
            src={activeSlide.image}
            alt={activeSlide.alt}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        <div className="design-reel-overlay" />
        <div className="design-reel-caption">
          <span className="design-reel-tag">{activeSlide.tag}</span>
          <h3>{activeSlide.title}</h3>
          <p>{activeSlide.description}</p>
        </div>
        <div className="design-reel-controls" aria-label="Showcase controls">
          <button type="button" className="icon-button" onClick={goPrev} aria-label="Previous design">
            <ChevronLeft size={18} />
          </button>
          <button type="button" className="icon-button" onClick={() => setIsPaused(value => !value)} aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}>
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button type="button" className="icon-button" onClick={goNext} aria-label="Next design">
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="design-reel-progress" aria-hidden="true">
          <motion.span
            key={`${activeIndex}-${isPaused}-${reduceMotion}`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isPaused || reduceMotion ? 0 : 1 }}
            transition={{ duration: isPaused || reduceMotion ? 0 : 4.5, ease: 'linear' }}
          />
        </div>
      </div>
    </section>
  )
}

function Home() {
  const { preferences } = useSitePreferences()
  const reduceMotion = preferences.motion === 'reduced'

  return (
    <main>
      <section className="hero-section">
        {siteConfig.hero.video && <video className="hero-video" autoPlay={preferences.motion !== 'reduced'} muted loop playsInline poster={preferences.heroImage} aria-hidden="true"><source src={siteConfig.hero.video} type="video/mp4" /></video>}
        <img className="hero-image" src={preferences.heroImage} alt="" fetchPriority="high" />
        <div className="hero-overlay" />
        <motion.div className="hero-content" initial={reduceMotion ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 1 }}>
          <span className="eyebrow">{siteConfig.name}</span><h1>{siteConfig.hero.title}</h1><h2>{siteConfig.hero.subtitle}</h2><p>{siteConfig.hero.description}</p>
          <div className="hero-actions"><Link className="button primary" to="/projects">Explore Projects <ArrowRight size={18} /></Link><Link className="button ghost" to="/services">Our Services</Link><Link className="button text-button" to="/quote">Book Consultation</Link></div>
        </motion.div>
        <div className="hero-side"><span>01</span><i /><span>EXPERIENCE THE FUTURE</span></div>
        <a className="scroll-cue" href="#intro"><span /> Scroll to explore</a>
      </section>
      <section className="intro section" id="intro"><div><span className="eyebrow">DESIGN. BUILD. TRANSFORM.</span><h2>Spaces that feel<br />entirely <em>yours.</em></h2></div><p>From concept to completion, we bring architecture, colour, craftsmanship and technology together in one considered experience.</p></section>
      <section className="services-grid section">
        {[
          { number: '01', title: 'Interior & False Ceiling', text: 'UPVC & plywood works, modular kitchens, false ceilings and complete cafe setups.', link: '/interior-design', image: '/images/modular-kitchen-gloss.jpg', alt: 'Glossy modular kitchen with linear LED profile false ceiling', icon: '✦' },
          { number: '02', title: 'Painting', text: 'Premium interior & exterior finishes with exact colour visualization for every surface.', link: '/painting-studio', image: '/images/exterior-gold-white-villa.jpg', alt: 'White and gold modern villa exterior painting', icon: '◒' },
          { number: '03', title: 'Fabrication (MS & SS)', text: 'Custom MS and SS works including gates, railings, staircases and PEB structures.', link: '/fabrication', image: '/images/fabrication-workshop.webp', alt: 'Industrial MS and SS fabrication workshop machinery', icon: '◇' },
        ].map(service => (
          <Link className="service-card service-card-photo" key={service.title} to={service.link}>
            <img className="service-card-bg" src={service.image} alt={service.alt} loading="lazy" />
            <span className="service-card-overlay" aria-hidden="true" />
            <div className="service-card-content">
              <span className="service-number">{service.number}</span>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <span className="card-link">Explore <ChevronRight size={16} /></span>
            </div>
          </Link>
        ))}
      </section>
      <section className="showcase section" aria-labelledby="showcase-title">
        <div className="showcase-heading">
          <span className="eyebrow">DESIGNED FOR EVERYDAY LIVING</span>
          <h2 id="showcase-title">Spaces made to<br />feel like <em>home.</em></h2>
        </div>
        <div className="showcase-grid">
          <article className="showcase-card">
            <img src="/images/interior-slat-living-room.jpg" alt="Modern living room with vertical wooden slat partition and stone accent wall" loading="lazy" />
            <div className="showcase-copy"><span>01 / LIVING ROOM</span><h3>Comfort, with a considered point of view.</h3></div>
          </article>
          <article className="showcase-card">
            <img src="/images/modular-kitchen-gloss.jpg" alt="Glossy modular kitchen with black Gola profiles and linear LED false ceiling" loading="lazy" />
            <div className="showcase-copy"><span>02 / MODULAR KITCHEN & CEILING</span><h3>Beautifully planned for the way you cook.</h3></div>
          </article>
          <article className="showcase-card">
            <img src="/images/interior-wood-cove-living.jpg" alt="Warm living room featuring timber cove ceiling lighting and wooden blinds" loading="lazy" />
            <div className="showcase-copy"><span>03 / INTERIOR FINISHES</span><h3>Warm textures and lighting built around you.</h3></div>
          </article>
        </div>
      </section>
      <ClientsSection />
      <ConstructionShowcase />
      <section className="cta-section section"><div><span className="eyebrow">YOUR VISION, VISUALIZED</span><h2>See it before<br />we build it.</h2></div><Link className="button primary" to="/design-studio">Open Design Studio <ArrowRight size={18} /></Link></section>
    </main>
  )
}

function ClientLogoBadge({ client }: { client: (typeof clients)[number] }) {
  if (client.logoImage) {
    return (
      <div className="client-logo-badge client-logo-image" style={{ '--client-accent': client.accent } as CSSProperties}>
        <img src={client.logoImage} alt={`${client.name} logo`} loading="lazy" />
      </div>
    )
  }

  return (
    <div className={`client-logo-badge motif-${client.motif}`} style={{ '--client-accent': client.accent } as CSSProperties} aria-hidden="true">
      <svg className="client-logo-mark" viewBox="0 0 64 64" fill="none">
        <rect x="4" y="4" width="56" height="56" rx="12" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />
        {client.motif === 'turf' && (
          <>
            <path d="M12 46 Q32 30 52 46" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.5" />
            <path d="M18 48 Q32 36 46 48" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.35" />
          </>
        )}
        {client.motif === 'commercial' && (
          <path d="M14 48 V22 L28 16 V48 M34 48 V28 L50 22 V48" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.38" />
        )}
        {client.motif === 'industrial' && (
          <path d="M12 48 V32 L26 24 V32 L40 24 V32 L52 24 V48" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.38" />
        )}
        {client.motif === 'construction' && (
          <path d="M14 48 L32 16 L50 48 M21 38 H43" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.38" />
        )}
        {client.motif === 'textile' && (
          <path d="M12 20 Q22 28 32 20 T52 20 M12 44 Q22 36 32 44 T52 44" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.38" />
        )}
        {client.motif === 'peb' && (
          <path d="M10 46 V28 L32 16 L54 28 V46 M10 28 H54 M32 16 V46" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.38" />
        )}
      </svg>
      <span className="client-logo-initials">{client.initials}</span>
    </div>
  )
}

function ClientsSection() {
  return (
    <section className="clients-section section" aria-labelledby="clients-title">
      <div className="clients-heading">
        <div>
          <span className="eyebrow">TRUSTED PARTNERS</span>
          <h2 id="clients-title">Our <em>clients.</em></h2>
        </div>
        <p>Delivering infrastructure, construction, commercial and PEB structure projects across Tamil Nadu and Andhra Pradesh.</p>
      </div>
      <div className="clients-grid">
        {clients.map((client, index) => (
          <article className="client-card" key={client.name} style={{ '--client-accent': client.accent } as CSSProperties}>
            <div className="client-card-top">
              <ClientLogoBadge client={client} />
              <span className="client-number">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <h3>{client.name}</h3>
            <p className="client-scope">{client.scope}</p>
            {client.location && (
              <span className="client-location">
                <MapPin size={13} aria-hidden="true" /> {client.location}
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

type DetailCardImage = {
  src: string
  alt: string
  summary?: string
  highlights?: string[]
  videoUrl?: string
}

const interiorDesignImages: DetailCardImage[] = [
  { src: '/images/interior-slat-living-room.jpg', alt: 'Modern living room with vertical wooden slat divider and stone wall', summary: 'Warm living space combining vertical timber slats, stone cladding, acoustic wall finishes and layered ambient lighting.', highlights: ['Timber slat partition', 'Natural stone feature wall', 'Custom wall painting & textures', 'Warm recessed lighting'] },
  { src: '/images/interior-wood-cove-living.jpg', alt: 'Warm residential living room with wood cove ceiling and Venetian blinds', summary: 'Cosy residential living concept featuring timber cove false ceiling, charcoal accent walls and built-in plywood shelving.', highlights: ['Wood cove false ceiling', 'Built-in plywood cabinetry', 'Venetian blinds & flooring', 'Matte accent wall painting'] },
  { src: '/images/modular-kitchen-gloss.jpg', alt: 'Glossy taupe modular kitchen with black Gola profiles and LED false ceiling', summary: 'High-gloss UPVC and plywood modular kitchen with black Gola profiles, quartz countertop, backlit shelving and linear LED false ceiling.', highlights: ['UPVC & plywood cabinets', 'Linear LED profile ceiling', 'Quartz countertop & chimney', 'Soft-close hardware'] },
  { src: '/images/interior-staircase-tv-lounge.jpg', alt: 'Duplex living room with floating wood staircase and TV console', summary: 'Seamless duplex layout connecting a floating wood-and-steel staircase with a full-width minimalist TV console.', highlights: ['MS/SS staircase framing', 'Floating media console', 'Open-plan zoning', 'Warm neutral palette'] },
  { src: '/images/cafe-modern-wood.jpg', alt: 'Modern turnkey cafe interior with custom wood counter and seating', summary: 'Complete cafe interior pairing custom wood counters, black track lighting, geometric pendants and durable seating.', highlights: ['Custom coffee bar counter', 'Track & pendant lighting', 'MS frame seating', 'Backlit display shelving'] },
  { src: '/images/interior-open-plan-living.jpg', alt: 'Bright open-plan living space with neutral palette and chandelier', summary: 'Open-plan living and dining hall anchored by a sculptural chandelier, neutral wall finishes and floating timber staircase.', highlights: ['Open-plan spatial flow', 'False ceiling & spotlights', 'Glass balustrade stairs', 'Designer paint finishes'] },
]

const cafeSetupImages: DetailCardImage[] = [
  { src: '/images/cafe-mezzanine-hall.jpg', alt: 'Double-height cafe interior with stone feature wall and black steel mezzanine staircase', summary: 'Grand double-height turnkey cafe featuring an MS/SS mezzanine structure, stone feature wall, timber bar counter and halo globe chandeliers.', highlights: ['MS & SS mezzanine frame', 'Custom timber service bar', 'Stone wall & acoustic ceiling', 'Architectural globe lighting'] },
  { src: '/images/cafe-modern-wood.jpg', alt: 'Modern wood and black coffee shop interior with geometric pendant lighting', summary: 'Contemporary coffee shop designed for smooth customer flow with warm oak bar counters, black metal seating and backlit shelves.', highlights: ['Plywood & oak bar counter', 'Geometric pendant lights', 'Powder-coated MS frames', 'Menu board & branding wall'] },
  { src: '/images/cafe-olive-counter.jpg', alt: 'Cafe interior with olive accent wall and glossy black tiled espresso counter', summary: 'Inviting neighbourhood cafe combining matte olive wall painting, subway-tiled espresso bar, track spotlights and industrial chairs.', highlights: ['Matte accent wall painting', 'Tiled espresso counter', 'Track lighting layout', 'Chalkboard menu & shelves'] },
  { src: '/images/cafe-industrial-espresso.jpg', alt: 'Industrial cafe with dark matte ceiling and curved mosaic coffee bar', summary: 'Refined industrial espresso bar with dark matte ceiling finish, curved mosaic counter, warm display shelving and brick-pattern flooring.', highlights: ['Dark false ceiling finish', 'Curved tiled service bar', 'Warm sconce lighting', 'Patterned brick flooring'] },
  { src: '/images/cafe-green-wall.jpg', alt: 'Cafe interior featuring artificial green wall and slatted wood false ceiling', summary: 'Vibrant biophilic cafe setup combining a vertical green feature wall, timber slat false ceiling and backlit overhead menu soffit.', highlights: ['Slatted wood false ceiling', 'Green feature wall panels', 'Backlit menu signage soffit', 'Compact table layout'] },
  { src: '/images/cafe-cozy-boutique.jpg', alt: 'Compact cozy cafe setup with tufted teal bench seating and pastry showcase', summary: 'Space-smart boutique cafe setup maximising seating capacity with built-in bench seating, glass pastry showcase and warm pendant lights.', highlights: ['Built-in bench seating', 'Glass pastry counter', 'Warm layered lighting', 'Budget-friendly turnkey fitout'] },
]

const fabricationImages: DetailCardImage[] = [
  { src: '/images/exterior-gold-white-villa.jpg', alt: 'Modern villa with decorative wrought iron steel gate', summary: 'Custom-fabricated MS and SS entrance gates engineered for security, weather resistance and architectural appeal.', highlights: ['Custom MS/SS gate design', 'Anti-rust primer & coating', 'Precision welding finish', 'Site measurement & fitting'] },
  { src: '/images/exterior-before-after-white.jpg', alt: 'Renovated home exterior with contemporary metal pergola and gates', summary: 'Exterior metal pergolas, balcony frames and matching gate work paired with modern repainting.', highlights: ['Roof & balcony pergolas', 'Structural MS/SS frames', 'Powder-coated finishes', 'Integrated exterior makeover'] },
  { src: '/images/interior-open-plan-living.jpg', alt: 'Floating staircase with glass balustrade and steel fittings', summary: 'Architectural stainless steel railings and toughened glass balustrades crafted for crisp modern interiors.', highlights: ['304-grade SS railings', 'Toughened glass clamps', 'Staircase & balcony safety', 'Brushed or mirror polish'] },
  { src: '/images/interior-staircase-tv-lounge.jpg', alt: 'Architectural wood and steel staircase fabrication reference', summary: 'Heavy-duty steel stringer staircases finished cleanly with wooden treads and concealed anchors.', highlights: ['Load-tested MS structure', 'Wood & steel integration', 'Clean welded joints', 'Custom site dimensions'] },
  { src: '/images/fabrication-workshop.webp', alt: 'Steel fabrication workshop machinery', summary: 'In-house fabrication setup supporting industrial sheds, PEB structure buildings and custom frames.', highlights: ['PEB structure fabrication', 'Industrial shed trusses', 'Sheet metal cutting & bending', 'Quality-checked assembly'] },
  { src: '/images/project-custom-fabrication.webp', alt: 'Precision finishing and structural framing equipment', summary: 'End-to-end structural and cafe metalwork delivered from workshop fabrication to on-site installation.', highlights: ['Cafe counter steel frames', 'Canopies & signage frames', 'On-site erection team', 'Timely project handover'] },
]

const aboutImages: DetailCardImage[] = [
  { src: '/images/interior-open-plan-living.jpg', alt: 'Design-led open-plan interior planning', summary: 'Every project starts with practical space planning, colour direction and clear finish selection before work begins.', highlights: ['Site consultation & layout', 'Material & colour planning', 'Transparent quotation', 'Dedicated supervision'] },
  { src: '/images/interior-slat-living-room.jpg', alt: 'Premium timber, stone and upholstery finishes', summary: 'We work with durable UPVC, plywood, SS/MS steel and weather-ready paints tailored to Indian climates.', highlights: ['Quality plywood & UPVC', 'Branded interior/exterior paints', 'MS & SS structural steel', 'Clean finishing standards'] },
  { src: '/images/fabrication-workshop.webp', alt: 'Precision fabrication and execution workshop', summary: 'Coordinated execution across painting, false ceiling, carpentry, cafe setups and fabrication under one roof.', highlights: ['Single-team coordination', 'In-house MS/SS workshop', 'Residential & commercial', 'On-schedule delivery'] },
  { src: '/images/exterior-gold-white-villa.jpg', alt: 'Completed architectural exterior elevation reference', summary: 'Serving clients across Krishnagiri, Salem, Barugur, Tharamangalam, Mecheri and Hindupur.', highlights: ['Turf & infra projects', 'PEB structure buildings', 'Commercial & textile units', 'Turnkey cafe setups'] },
]

function SectionPage({ title, eyebrow, intro, cards, images, showClients = false }: { title: string; eyebrow: string; intro: string; cards: string[]; images?: DetailCardImage[]; showClients?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const { preferences } = useSitePreferences()
  const reduceMotion = preferences.motion === 'reduced'
  const hasSlides = Boolean(images && images.length > 0)
  const activeImage = selectedIndex !== null && images ? images[selectedIndex] : null
  const activeCardTitle = selectedIndex !== null ? cards[selectedIndex] : ''

  useEffect(() => {
    if (selectedIndex === null || !hasSlides || !isPlaying || reduceMotion || !images) return
    const timer = window.setInterval(() => {
      setSelectedIndex(current => (current === null ? null : (current + 1) % images.length))
    }, 5200)
    return () => window.clearInterval(timer)
  }, [selectedIndex, hasSlides, isPlaying, reduceMotion, images])

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null)
      if (!images) return
      if (event.key === 'ArrowRight') setSelectedIndex(current => (current === null ? null : (current + 1) % images.length))
      if (event.key === 'ArrowLeft') setSelectedIndex(current => (current === null ? null : (current - 1 + images.length) % images.length))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, images])

  const openCard = (index: number) => {
    if (!images?.[index]) return
    setSelectedIndex(index)
    setIsPlaying(true)
  }

  const moveSlide = (direction: -1 | 1) => {
    if (!images || selectedIndex === null) return
    setSelectedIndex((selectedIndex + direction + images.length) % images.length)
  }

  const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '')
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello ${siteConfig.name}, I would like to enquire about ${activeCardTitle} (${title}).`)}`
    : ''

  return (
    <main className="content-page">
      <header className="page-hero"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{intro}</p></header>
      <section className="section detail-grid">
        {cards.map((card, i) => {
          const image = images?.[i]
          return (
            <article className={image ? 'detail-card detail-card-with-image detail-card-interactive' : 'detail-card'} key={card}>
              {image && (
                <button type="button" className="detail-card-media-btn" onClick={() => openCard(i)} aria-label={`Open 3D walkthrough for ${card}`}>
                  <img className="detail-card-image" src={image.src} alt={image.alt} loading="lazy" />
                  <span className="detail-card-play-badge" aria-hidden="true">
                    <Play size={14} /> 3D Walkthrough
                  </span>
                </button>
              )}
              <div className="detail-card-content">
                <span>0{i + 1}</span>
                <h2>{card}</h2>
                <div className="detail-card-actions">
                  {image ? (
                    <button type="button" className="detail-card-explore" onClick={() => openCard(i)}>
                      Explore 3D View <Play size={13} aria-hidden="true" />
                    </button>
                  ) : null}
                  <Link to={`/quote?service=${encodeURIComponent(card)}`}>Enquire <ArrowRight size={16} /></Link>
                </div>
              </div>
            </article>
          )
        })}
      </section>
      {showClients && <ClientsSection />}

      <AnimatePresence>
        {selectedIndex !== null && activeImage && images && (
          <motion.div
            className="walkthrough-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCardTitle} 3D walkthrough`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28 }}
            onClick={event => { if (event.target === event.currentTarget) setSelectedIndex(null) }}
          >
            <motion.div
              className="walkthrough-modal"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotateX: 8, y: 24 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94, rotateX: -5, y: 18 }}
              transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <button type="button" className="icon-button walkthrough-close" onClick={() => setSelectedIndex(null)} aria-label="Close walkthrough">
                <X size={20} />
              </button>

              <div className="walkthrough-stage">
                {activeImage.videoUrl ? (
                  <video className="walkthrough-video" src={activeImage.videoUrl} controls autoPlay muted loop playsInline />
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeImage.src}
                      className={reduceMotion || !isPlaying ? 'walkthrough-image' : 'walkthrough-image walkthrough-motion-3d'}
                      src={activeImage.src}
                      alt={activeImage.alt}
                      initial={reduceMotion ? false : { opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: reduceMotion ? 0 : 0.6, ease: 'easeOut' }}
                    />
                  </AnimatePresence>
                )}
                <div className="walkthrough-stage-overlay" aria-hidden="true" />
                <div className="walkthrough-stage-top">
                  <span className="walkthrough-live-pill">
                    <i /> {isPlaying && !reduceMotion ? '3D WALKTHROUGH PLAYING' : '3D WALKTHROUGH PAUSED'}
                  </span>
                  <span className="walkthrough-counter">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                </div>
                <div className="walkthrough-stage-controls">
                  <button type="button" className="icon-button" onClick={() => moveSlide(-1)} aria-label="Previous setup"><ChevronLeft size={18} /></button>
                  <button type="button" className="icon-button" onClick={() => setIsPlaying(value => !value)} aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}>
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                  <button type="button" className="icon-button" onClick={() => moveSlide(1)} aria-label="Next setup"><ChevronRight size={18} /></button>
                </div>
                <div className="walkthrough-progress" aria-hidden="true">
                  <motion.span
                    key={`${selectedIndex}-${isPlaying}-${reduceMotion}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPlaying && !reduceMotion ? 1 : 0 }}
                    transition={{ duration: isPlaying && !reduceMotion ? 5.2 : 0, ease: 'linear' }}
                  />
                </div>
              </div>

              <div className="walkthrough-info">
                <span className="eyebrow">{eyebrow} · 0{selectedIndex + 1}</span>
                <h2>{activeCardTitle}</h2>
                <p className="walkthrough-summary">{activeImage.summary ?? intro}</p>
                {activeImage.highlights && activeImage.highlights.length > 0 && (
                  <ul className="walkthrough-highlights">
                    {activeImage.highlights.map(item => (
                      <li key={item}><span>✦</span> {item}</li>
                    ))}
                  </ul>
                )}
                <div className="walkthrough-thumbs" aria-label="Switch setup">
                  {images.map((item, index) => (
                    <button
                      key={`${item.src}-${index}`}
                      type="button"
                      className={selectedIndex === index ? 'active' : ''}
                      onClick={() => setSelectedIndex(index)}
                      aria-label={`View ${cards[index]}`}
                    >
                      <img src={item.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
                <div className="walkthrough-cta">
                  <Link className="button primary" to={`/quote?service=${encodeURIComponent(activeCardTitle)}`} onClick={() => setSelectedIndex(null)}>
                    Request quote <ArrowRight size={16} />
                  </Link>
                  {whatsappUrl && (
                    <a className="button ghost" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={16} /> WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

function EnquiryForm() {
  const [searchParams] = useSearchParams()
  const requestedService = searchParams.get('service')
  const availableServices = ['False Ceiling', 'Fabrication (MS & SS Works)', 'Painting', 'Interior UPVC & Plywood Works', 'Cafe Setups', 'Residential Construction', 'Commercial Construction', 'Interior Design', 'Exterior Design', 'Interior Painting', 'Exterior Painting', 'Modular Kitchen', 'Flooring', 'Renovation', 'Office Interior', 'Factory Construction', 'Workshop Fabrication (MS & SS Works)', 'Architectural Visualization', 'Fabrication']
  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    location: '',
    service: requestedService && availableServices.includes(requestedService) ? requestedService : 'Interior Design',
    propertyType: 'Residential',
    area: '',
    budget: '',
    message: '',
  })
  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }))
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `Hello ${siteConfig.name},\nName: ${form.name}\nMobile: ${form.mobile}\nEmail: ${form.email}\nLocation: ${form.location}\nService: ${form.service}\nProperty type: ${form.propertyType}\nApproximate area: ${form.area}\nBudget: ${form.budget}\nProject: ${form.message}`
    const number = siteConfig.contact.whatsappNumber.replace(/\D/g, '')
    const target = number ? `https://wa.me/${number}` : 'https://wa.me/'
    window.open(`${target}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
  }
  return <form className="enquiry-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Name<input required autoComplete="name" value={form.name} onChange={e => update('name', e.target.value)} /></label>
      <label>Phone number<input required type="tel" autoComplete="tel" value={form.mobile} onChange={e => update('mobile', e.target.value)} /></label>
      <label>Email<input required type="email" autoComplete="email" value={form.email} onChange={e => update('email', e.target.value)} /></label>
      <label>Location<input required autoComplete="address-level2" value={form.location} onChange={e => update('location', e.target.value)} /></label>
      <label>Required service<select value={form.service} onChange={e => update('service', e.target.value)}>{availableServices.map(service => <option key={service}>{service}</option>)}</select></label>
      <label>Property type<select value={form.propertyType} onChange={e => update('propertyType', e.target.value)}>{['Residential', 'Commercial', 'Office', 'Factory', 'Other'].map(type => <option key={type}>{type}</option>)}</select></label>
      <label>Approximate area<input value={form.area} onChange={e => update('area', e.target.value)} placeholder="e.g. 1,200 sq ft" /></label>
      <label>Approximate budget<input value={form.budget} onChange={e => update('budget', e.target.value)} /></label>
    </div>
    <label>Project description<textarea rows={5} value={form.message} onChange={e => update('message', e.target.value)} /></label>
    {!siteConfig.contact.whatsappNumber && <p className="form-note">No business WhatsApp number is configured. WhatsApp will ask you to choose a recipient.</p>}
    <button className="button primary" type="submit"><MessageCircle size={18} /> Request quotation on WhatsApp</button>
  </form>
}

function QuotePage() {
  const phoneHref = siteConfig.contact.phone.replace(/\s+/g, '')
  const whatsappHref = siteConfig.contact.whatsappNumber ? `https://wa.me/${siteConfig.contact.whatsappNumber.replace(/\D/g, '')}` : ''
  return <main className="content-page"><header className="page-hero"><span className="eyebrow">START A PROJECT</span><h1>Get a quote</h1><p>Tell us what you want to transform.</p></header><section className="section quote-layout"><EnquiryForm /><aside className="contact-card"><h3>Direct contact</h3>{siteConfig.contact.phone ? <a href={`tel:${phoneHref}`}><Phone size={17} /> {siteConfig.contact.phone}</a> : <p><Phone size={17} /> Call number not configured</p>}{siteConfig.contact.email ? <a href={`mailto:${siteConfig.contact.email}`}><Mail size={17} /> {siteConfig.contact.email}</a> : <p><Mail size={17} /> Email not configured</p>}{whatsappHref && <a href={whatsappHref} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WhatsApp us</a>}{siteConfig.contact.address && <p className="contact-address"><MapPin size={17} /> <span>{siteConfig.contact.address}</span></p>}</aside></section></main>
}

function Footer() {
  const phoneHref = siteConfig.contact.phone.replace(/\s+/g, '')
  return (
    <footer className="site-footer">
      <div className="footer-main section">
        <div className="footer-about">
          <Link to="/" className="footer-brand" aria-label="Sreevan Infra Projects home">
            <img src={sreevanLogo} alt="Sreevan Infra Projects" />
          </Link>
          <p>Interior design, painting and fabrication—thoughtfully planned and crafted for your space.</p>
          <div className="footer-contact">
            {siteConfig.contact.phone && <a href={`tel:${phoneHref}`}><Phone size={14} aria-hidden="true" /> {siteConfig.contact.phone}</a>}
            {siteConfig.contact.email && <a href={`mailto:${siteConfig.contact.email}`}><Mail size={14} aria-hidden="true" /> {siteConfig.contact.email}</a>}
            {siteConfig.contact.address && <p><MapPin size={14} aria-hidden="true" /> <span>{siteConfig.contact.address}</span></p>}
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <h2>Explore</h2>
          {navItems.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}
        </nav>
        <div className="footer-services">
          <h2>Our services</h2>
          <Link to="/interior-design">UPVC, Plywood & False Ceiling</Link>
          <Link to="/painting-studio">Interior & Exterior Painting</Link>
          <Link to="/fabrication">MS & SS Fabrication</Link>
          <Link to="/cafe-setups">Cafe Setups</Link>
          <Link to="/design-studio">Painting Visualization Studio</Link>
        </div>
        <div className="footer-cta">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <Link className="button primary" to="/quote">Let's talk <ArrowRight size={17} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Sreevan Infra Projects</span>
        <span>Designed around your vision.</span>
      </div>
    </footer>
  )
}

function PageMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageTitles: Record<string, string> = {
      '/': 'Home',
      '/about': 'About',
      '/services': 'Services',
      '/projects': 'Projects',
      '/design-studio': '3D Design Studio',
      '/interior-design': 'Interior Design',
      '/painting-studio': 'Painting Studio',
      '/exterior-painting': 'Exterior Painting',
      '/office-interior': 'Office Interior',
      '/fabrication': 'Fabrication',
      '/cafe-setups': 'Cafe Setups',
      '/contact': 'Contact',
      '/quote': 'Request a Quote',
    }
    const page = pageTitles[pathname] ?? pageTitles['/']
    document.title = `${page} | ${siteConfig.name}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${siteConfig.name} — ${page.toLowerCase()}, construction, painting and architectural design.`)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', `${page} | ${siteConfig.name}`)
  }, [pathname])

  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()
  const { preferences } = useSitePreferences()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: preferences.motion === 'reduced' ? 'auto' : 'smooth' })
  }, [pathname, preferences.motion])

  return null
}

function MobileQuickBar() {
  const phoneHref = siteConfig.contact.phone.replace(/\s+/g, '')
  const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '')
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello ${siteConfig.name}, I would like to discuss a project.`)}`
    : ''

  return (
    <nav className="mobile-quick-bar" aria-label="Quick contact actions">
      {siteConfig.contact.phone && (
        <a href={`tel:${phoneHref}`} className="mobile-quick-action">
          <Phone size={18} aria-hidden="true" />
          <span>Call</span>
        </a>
      )}
      {whatsappHref && (
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mobile-quick-action mobile-quick-whatsapp">
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      )}
      <Link to="/quote" className="mobile-quick-action mobile-quick-quote">
        <ArrowRight size={18} aria-hidden="true" />
        <span>Get Quote</span>
      </Link>
    </nav>
  )
}

function AppContent() {
  const { preferences } = useSitePreferences()

  return (
    <MotionConfig reducedMotion={preferences.motion === 'reduced' ? 'always' : 'user'}>
      <div className="app" data-theme={preferences.theme} data-motion={preferences.motion} data-parallax={preferences.parallax} style={{ '--gold': siteConfig.colors.accent, '--navy': siteConfig.colors.primary } as CSSProperties}>
        <PageMetadata />
        <ScrollToTop />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/design-studio" element={<StudioPage title="Interactive Interior Studio" />} />
          <Route path="/painting-studio" element={<StudioPage title="Painting Visualization Studio" />} />
          <Route path="/exterior-painting" element={<StudioPage title="Exterior Painting Studio" exterior />} />
          <Route path="/office-interior" element={<StudioPage title="Office Interior Studio" office />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/interior-design" element={<SectionPage title="Interior Design" eyebrow="UPVC, PLYWOOD & FALSE CEILING" intro="Thoughtful interiors, false ceilings, UPVC & plywood works and cafe setups shaped around how you live and work." cards={['Living room', 'Bedroom', 'Modular kitchen (UPVC & Plywood)', 'False ceiling & lighting', 'Cafe setups', 'Commercial interiors']} images={interiorDesignImages} />} />
          <Route path="/fabrication" element={<SectionPage title="Fabrication (MS & SS)" eyebrow="CUSTOM MS & SS METALWORK" intro="Precision MS and SS fabrication for gates, railings, stairs, cafe structures and architectural metalwork." cards={['MS & SS steel gates', 'Decorative gates', 'SS & MS railings', 'Staircases', 'PEB & steel structures', 'Roofing & cafe frames']} images={fabricationImages} />} />
          <Route path="/cafe-setups" element={<SectionPage title="Cafe Setups" eyebrow="TURNKEY CAFE INTERIORS" intro="Complete cafe setups combining counters, seating, lighting, false ceilings, painting and custom MS/SS fabrication." cards={['Mezzanine & large cafes', 'Modern coffee bars', 'Espresso & tea counters', 'Industrial cafe themes', 'Green wall & ceiling setups', 'Compact boutique cafes']} images={cafeSetupImages} />} />
          <Route path="/about" element={<SectionPage title="About Sreevan" eyebrow="OUR STUDIO" intro="We combine practical construction expertise with modern visual planning." cards={['Design-led planning', 'Premium materials', 'Precision execution', 'Clear communication']} images={aboutImages} showClients />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<QuotePage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <MobileQuickBar />
      </div>
    </MotionConfig>
  )
}

function App() {
  return <SitePreferencesProvider><AppContent /></SitePreferencesProvider>
}

export default App
