import { useState } from 'react'
import { ArrowRight, ChevronDown, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import WalkthroughModal, { type WalkthroughItem } from './WalkthroughModal'

const walkthroughItems: WalkthroughItem[] = services.map((service, index) => ({
  title: service.title,
  eyebrow: `SERVICE ${String(index + 1).padStart(2, '0')} / ${String(services.length).padStart(2, '0')}`,
  image: service.image,
  alt: service.alt,
  summary: service.description,
  highlights: [service.benefit, 'Site measurement & planning', 'Transparent quotation', 'Skilled execution team'],
  videoUrl: service.videoUrl,
  serviceName: service.title,
}))

export default function ServicesPage() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  return (
    <main className="content-page">
      <header className="page-hero">
        <span className="eyebrow">WHAT WE CREATE</span>
        <h1>Our services</h1>
        <p>Construction, interiors, false ceilings, UPVC &amp; plywood, painting, cafe setups and MS/SS fabrication—planned around your space.</p>
      </header>
      <section className="section services-page-grid" aria-label="Available services">
        {services.map((service, index) => {
          const isExpanded = expanded === service.title
          return (
            <motion.article className="service-detail-card" key={service.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.4 }}>
              <button type="button" className="detail-card-media-btn" onClick={() => setSelectedIndex(index)} aria-label={`Open 3D walkthrough for ${service.title}`}>
                <img className="service-detail-image" src={service.image} alt={service.alt} loading="lazy" />
                <span className="detail-card-play-badge" aria-hidden="true">
                  <Play size={13} /> 3D Demo
                </span>
              </button>
              <div className="service-detail-copy">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                {isExpanded && <p className="service-benefit">{service.benefit}</p>}
                <div className="service-detail-actions">
                  <button className="service-details-toggle" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : service.title)}>
                    {isExpanded ? 'Hide details' : 'View details'} <ChevronDown size={15} aria-hidden="true" />
                  </button>
                  <button type="button" className="detail-card-explore" onClick={() => setSelectedIndex(index)}>
                    3D Demo <Play size={12} aria-hidden="true" />
                  </button>
                  <Link to={`/quote?service=${encodeURIComponent(service.title)}`}>Request quotation <ArrowRight size={15} aria-hidden="true" /></Link>
                </div>
              </div>
            </motion.article>
          )
        })}
      </section>
      <WalkthroughModal items={walkthroughItems} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
    </main>
  )
}
