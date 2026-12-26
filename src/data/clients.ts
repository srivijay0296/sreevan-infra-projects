export type Client = {
  name: string
  initials: string
  location?: string
  scope: string
  accent: string
  motif: 'turf' | 'commercial' | 'industrial' | 'construction' | 'textile' | 'peb'
  logoImage?: string
}

export const clients: Client[] = [
  { name: 'Nova Turff', initials: 'NT', location: 'Salem', scope: 'Turf & Infrastructure', accent: '#3fb67a', motif: 'turf' },
  { name: 'RMS Groups', initials: 'RMS', location: 'Salem', scope: 'Commercial Works', accent: '#c9a86a', motif: 'commercial' },
  { name: 'Saify Ind Pvt Ltd', initials: 'SI', location: 'Hindupur', scope: 'Industrial Infrastructure', accent: '#5aa0d6', motif: 'industrial' },
  { name: 'PNS Constructions', initials: 'PNS', location: 'Salem', scope: 'Construction Projects', accent: '#e09a52', motif: 'construction' },
  { name: 'CKS Constructions', initials: 'CKS', location: 'Barugur', scope: 'Construction Projects', accent: '#d8a65a', motif: 'construction' },
  { name: 'Sasta Textiles', initials: 'ST', location: 'Tharamangalam', scope: 'Textile & Commercial Facility', accent: '#c87ca4', motif: 'textile' },
  { name: 'Dev Turff', initials: 'DT', location: 'Mecheri', scope: 'Turf & Infrastructure', accent: '#4ec98c', motif: 'turf' },
  { name: 'NR Enterprise', initials: 'NR', scope: 'PEB Structure Building', accent: '#8ca9c9', motif: 'peb' },
]
