import type { WalkthroughItem } from '../components/WalkthroughModal'

export type Client = {
  name: string
  initials: string
  location?: string
  scope: string
  accent: string
  motif: 'turf' | 'commercial' | 'industrial' | 'construction' | 'textile' | 'peb'
  logoImage?: string
  projectItems?: WalkthroughItem[]
}

const novaTurffProjectItems: WalkthroughItem[] = [
  {
    title: 'Nova Turff — Project Video Walkthrough',
    eyebrow: 'COMPLETED CLIENT PROJECT · SALEM',
    image: '/images/nova-turff-1.jpg',
    videoUrl: '/videos/nova-turff-video.mp4',
    alt: 'Nova Turff Salem circular box cricket and football turf walkthrough video',
    summary: 'Completed turnkey circular sports turf arena for Nova Turff in Salem — featuring structural MS pole fabrication, high-strength sports netting enclosure, artificial turf surface, floodlight towers and interlocking paver apron.',
    highlights: ['Structural MS pole enclosure', 'Cricket pitch & sports turf', 'Full overhead & side netting', 'Floodlights & paver apron'],
    serviceName: 'Fabrication (MS & SS Works)',
  },
  {
    title: 'Nova Turff — Aerial Arena View',
    eyebrow: 'COMPLETED CLIENT PROJECT · 02 / 04',
    image: '/images/nova-turff-1.jpg',
    alt: 'Aerial view of completed circular turf arena with green enclosure netting and cricket pitch',
    summary: 'Full aerial overview showing the circular MS structural ring, high-tension side and top netting, artificial grass turf and red practice pitch strip.',
    highlights: ['Circular structural steel frame', 'High-density green sports net', 'Weather-ready exterior finish', 'Salem project handover'],
    serviceName: 'Fabrication (MS & SS Works)',
  },
  {
    title: 'Nova Turff — Ground & Seating Apron',
    eyebrow: 'COMPLETED CLIENT PROJECT · 03 / 04',
    image: '/images/nova-turff-2.jpg',
    alt: 'Ground-level view of green painted MS structural poles, goal post, floodlight towers and paver seating area',
    summary: 'Ground-level view of the painted green MS structural columns, steel goal post, perimeter floodlight towers and interlocking paver apron for players and visitors.',
    highlights: ['Anti-rust painted MS poles', 'Steel goal post & floodlights', 'Interlocking paver apron', 'Durable welded joints'],
    serviceName: 'Fabrication (MS & SS Works)',
  },
  {
    title: 'Nova Turff — Top-Down Drone View',
    eyebrow: 'COMPLETED CLIENT PROJECT · 04 / 04',
    image: '/images/nova-turff-3.jpg',
    alt: 'Drone top-down aerial shot of the circular Nova Turff sports enclosure',
    summary: 'Top-down drone view highlighting the clean circular footprint, tensioned perimeter trusses, overhead cable bracing and full-span turf layout.',
    highlights: ['Tensioned overhead net cables', 'Symmetric truss geometry', 'Turnkey site execution', 'Completed for Nova Turff'],
    serviceName: 'Fabrication (MS & SS Works)',
  },
]

export const clients: Client[] = [
  { name: 'Nova Turff', initials: 'NT', location: 'Salem', scope: 'Turf & Infrastructure', accent: '#3fb67a', motif: 'turf', projectItems: novaTurffProjectItems },
  { name: 'RMS Groups', initials: 'RMS', location: 'Salem', scope: 'Commercial Works', accent: '#c9a86a', motif: 'commercial' },
  { name: 'Saify Ind Pvt Ltd', initials: 'SI', location: 'Hindupur', scope: 'Industrial Infrastructure', accent: '#5aa0d6', motif: 'industrial' },
  { name: 'PNS Constructions', initials: 'PNS', location: 'Salem', scope: 'Construction Projects', accent: '#e09a52', motif: 'construction' },
  { name: 'CKS Constructions', initials: 'CKS', location: 'Barugur', scope: 'Construction Projects', accent: '#d8a65a', motif: 'construction' },
  { name: 'Sasta Textiles', initials: 'ST', location: 'Tharamangalam', scope: 'Textile & Commercial Facility', accent: '#c87ca4', motif: 'textile' },
  { name: 'Dev Turff', initials: 'DT', location: 'Mecheri', scope: 'Turf & Infrastructure', accent: '#4ec98c', motif: 'turf' },
  { name: 'NR Enterprise', initials: 'NR', scope: 'PEB Structure Building', accent: '#8ca9c9', motif: 'peb' },
]
