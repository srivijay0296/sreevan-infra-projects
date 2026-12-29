import { useMemo, useState } from 'react'
import { ArrowRight, Play, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { projectCategories, projects, type ProjectCategory } from '../data/projects'
import WalkthroughModal, { type WalkthroughItem } from './WalkthroughModal'

const walkthroughItems: WalkthroughItem[] = projects.map(project => ({
  title: project.title,
  eyebrow: `${project.category.toUpperCase()} · 3D WALKTHROUGH`,
  image: project.image,
  alt: project.alt,
  summary: project.description,
  highlights: [
    `Category: ${project.category}`,
    'Custom material & finish options',
    'Free site consultation',
    'Turnkey execution available',
  ],
  videoUrl: project.videoUrl,
  serviceName: project.category,
}))

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All')
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const filteredProjects = useMemo(() => projects.filter(project => {
    const matchesCategory = category === 'All' || project.category === category
    const terms = `${project.title} ${project.category} ${project.description}`.toLowerCase()
    return matchesCategory && terms.includes(query.trim().toLowerCase())
  }), [category, query])

  return (
    <main className="content-page">
      <header className="page-hero">
        <span className="eyebrow">SELECTED WORK</span>
        <h1>Our projects</h1>
        <p>Click any project below to open the interactive 3D walkthrough with full service details and direct enquiry.</p>
      </header>
      <section className="section projects-section" aria-label="Project gallery">
        <div className="projects-toolbar">
          <div className="project-filters" aria-label="Filter projects by category">
            <button className={category === 'All' ? 'active' : ''} onClick={() => setCategory('All')} aria-pressed={category === 'All'}>All</button>
            {projectCategories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
          </div>
          <label className="project-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search projects</span>
            <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects" />
          </label>
        </div>
        {filteredProjects.length > 0 ? (
          <div className="project-grid">
            {filteredProjects.map(project => {
              const index = projects.indexOf(project)
              return (
                <motion.button
                  className="project-card"
                  key={project.title}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Open 3D walkthrough for ${project.title}, ${project.category}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: (index % 3) * 0.07 }}
                >
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-card-shade" />
                  <span className="detail-card-play-badge" style={{ top: 14, right: 14, bottom: 'auto' }} aria-hidden="true">
                    <Play size={12} /> 3D Demo
                  </span>
                  <span className="project-card-meta"><span>{project.category}</span><ArrowRight size={17} aria-hidden="true" /></span>
                  <span className="project-card-title">{project.title}</span>
                </motion.button>
              )
            })}
          </div>
        ) : <p className="project-empty" role="status">No project references match your search.</p>}
      </section>
      <WalkthroughModal items={walkthroughItems} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
    </main>
  )
}
