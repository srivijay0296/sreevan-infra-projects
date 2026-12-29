import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, MessageCircle, Pause, Play, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../config/siteConfig'
import { useSitePreferences } from '../hooks/useSitePreferences'

export type WalkthroughItem = {
  title: string
  eyebrow: string
  image: string
  alt: string
  summary: string
  highlights?: string[]
  videoUrl?: string
  serviceName?: string
}

type WalkthroughModalProps = {
  items: WalkthroughItem[]
  selectedIndex: number | null
  onSelect: (index: number | null) => void
}

export default function WalkthroughModal({ items, selectedIndex, onSelect }: WalkthroughModalProps) {
  const [isPlaying, setIsPlaying] = useState(true)
  const { preferences } = useSitePreferences()
  const reduceMotion = preferences.motion === 'reduced'
  const activeItem = selectedIndex !== null ? items[selectedIndex] : null

  const closeModal = () => {
    setIsPlaying(true)
    onSelect(null)
  }

  useEffect(() => {
    if (selectedIndex === null || items.length <= 1 || !isPlaying || reduceMotion || activeItem?.videoUrl) return
    const timer = window.setInterval(() => {
      onSelect((selectedIndex + 1) % items.length)
    }, 5200)
    return () => window.clearInterval(timer)
  }, [selectedIndex, items.length, isPlaying, reduceMotion, onSelect, activeItem?.videoUrl])

  useEffect(() => {
    if (selectedIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPlaying(true)
        onSelect(null)
      }
      if (items.length <= 1) return
      if (event.key === 'ArrowRight') onSelect((selectedIndex + 1) % items.length)
      if (event.key === 'ArrowLeft') onSelect((selectedIndex - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, items.length, onSelect])

  const moveSlide = (direction: -1 | 1) => {
    if (selectedIndex === null || items.length <= 1) return
    onSelect((selectedIndex + direction + items.length) % items.length)
  }

  const serviceQuery = activeItem?.serviceName ?? activeItem?.title ?? 'Interior Design'
  const whatsappNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '')
  const whatsappUrl = whatsappNumber && activeItem
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello ${siteConfig.name}, I would like to enquire about ${activeItem.title}.`)}`
    : ''

  return (
    <AnimatePresence>
      {selectedIndex !== null && activeItem && (
        <motion.div
          className="walkthrough-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} 3D walkthrough`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.28 }}
          onClick={event => { if (event.target === event.currentTarget) closeModal() }}
        >
          <motion.div
            className="walkthrough-modal"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.92, rotateX: 8, y: 24 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94, rotateX: -5, y: 18 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="icon-button walkthrough-close" onClick={closeModal} aria-label="Close walkthrough">
              <X size={20} />
            </button>

            <div className="walkthrough-stage">
              {activeItem.videoUrl ? (
                <video className="walkthrough-video" src={activeItem.videoUrl} controls autoPlay muted loop playsInline />
              ) : (
                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeItem.image}-${selectedIndex}`}
                    className={reduceMotion || !isPlaying ? 'walkthrough-image' : 'walkthrough-image walkthrough-motion-3d'}
                    src={activeItem.image}
                    alt={activeItem.alt}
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
                  {String(selectedIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </div>
              <div className="walkthrough-stage-controls">
                {items.length > 1 && (
                  <button type="button" className="icon-button" onClick={() => moveSlide(-1)} aria-label="Previous setup"><ChevronLeft size={18} /></button>
                )}
                <button type="button" className="icon-button" onClick={() => setIsPlaying(value => !value)} aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}>
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                {items.length > 1 && (
                  <button type="button" className="icon-button" onClick={() => moveSlide(1)} aria-label="Next setup"><ChevronRight size={18} /></button>
                )}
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
              <span className="eyebrow">{activeItem.eyebrow}</span>
              <h2>{activeItem.title}</h2>
              <p className="walkthrough-summary">{activeItem.summary}</p>
              {activeItem.highlights && activeItem.highlights.length > 0 && (
                <ul className="walkthrough-highlights">
                  {activeItem.highlights.map(item => (
                    <li key={item}><span>✦</span> {item}</li>
                  ))}
                </ul>
              )}
              {items.length > 1 && (
                <div className="walkthrough-thumbs" aria-label="Switch setup">
                  {items.map((item, index) => (
                    <button
                      key={`${item.image}-${index}`}
                      type="button"
                      className={selectedIndex === index ? 'active' : ''}
                      onClick={() => onSelect(index)}
                      aria-label={`View ${item.title}`}
                    >
                      <img src={item.image} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
              <div className="walkthrough-cta">
                <Link className="button primary" to={`/quote?service=${encodeURIComponent(serviceQuery)}`} onClick={closeModal}>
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
  )
}
