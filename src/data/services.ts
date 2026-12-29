export type Service = {
  title: string
  image: string
  alt: string
  description: string
  benefit: string
  videoUrl?: string
}

export const services: Service[] = [
  { title: 'Residential Construction', image: '/images/exterior-gold-white-villa.jpg', alt: 'Modern two-storey residential villa elevation', description: 'Plan a home project from the first layout through finishing details.', benefit: 'A coordinated approach from concept to completion.' },
  { title: 'Commercial Construction', image: '/images/commercial-interior.webp', alt: 'Contemporary commercial interior reference', description: 'Thoughtful spaces for teams, clients and everyday operations.', benefit: 'Layouts shaped around how people use the space.' },
  { title: 'Interior Design', image: '/images/interior-slat-living-room.jpg', alt: 'Modern living room interior with wooden slat divider and stone wall', description: 'Interior concepts that balance materials, lighting and function.', benefit: 'A cohesive look across rooms and finishes.' },
  { title: 'Exterior Design', image: '/images/exterior-sage-elevation.jpg', alt: 'Contemporary three-storey house exterior elevation in sage and warm brown', description: 'Refresh the appearance and finish of your home exterior.', benefit: 'Exterior choices considered as one complete palette.' },
  { title: 'Interior Painting', image: '/images/interior-painting.webp', alt: 'Interior room being painted', description: 'Select interior paint finishes and colours for your rooms.', benefit: 'Colour choices planned for the light and use of each room.' },
  { title: 'Exterior Painting', image: '/images/exterior-teal-white.jpg', alt: 'Modern white and teal house exterior painting design', description: 'Plan a durable, considered finish for exterior walls.', benefit: 'A refreshed exterior with a consistent finish.' },
  { title: 'Modular Kitchen', image: '/images/modular-kitchen-gloss.jpg', alt: 'Glossy taupe modular kitchen with quartz countertop and LED ceiling', description: 'Custom UPVC and plywood modular kitchens built for preparation, storage and daily durability.', benefit: 'An efficient layout matched to your daily routine.' },
  { title: 'False Ceiling', image: '/images/interior-wood-cove-living.jpg', alt: 'Interior with timber-lined cove false ceiling and warm perimeter LED lighting', description: 'Modern gypsum, POP and LED profile false ceiling designs planned together with lighting.', benefit: 'Lighting and ceiling details designed together.' },
  { title: 'Flooring', image: '/images/interior-open-plan-living.jpg', alt: 'Bright open-plan living room featuring wide-plank wooden flooring', description: 'Choose flooring finishes to suit your space and its use.', benefit: 'Materials selected to complement the interior scheme.' },
  { title: 'Renovation', image: '/images/exterior-before-after-white.jpg', alt: 'Before and after home exterior renovation makeover', description: 'Plan room and facade updates around your needs, budget and existing space.', benefit: 'A clear, room-by-room transformation plan.' },
  { title: 'Office Interior', image: '/images/office-interior.webp', alt: 'Office interior planning reference', description: 'Create a welcoming, functional setting for focused work.', benefit: 'A layout that supports work and shared spaces.' },
  { title: 'Mezzanine Flooring', image: '/images/mezzanine-flooring-1.jpg', alt: 'Multi-level industrial steel mezzanine flooring and PEB structure building in Palasamudram', description: 'Heavy-duty industrial steel mezzanine floors, decking sheets, structural columns and staircases built inside PEB sheds and warehouses.', benefit: 'Double your usable floor space with engineered MS/PEB steel framing.', videoUrl: '/videos/mezzanine-flooring-video.mp4' },
  { title: 'Factory Construction', image: '/images/project-office-workspace.webp', alt: 'Factory workspace reference', description: 'Plan a practical facility with a focus on workflow and working space.', benefit: 'Space planning informed by operations.' },
  { title: 'Interior UPVC & Plywood Works', image: '/images/interior-apartment-kitchen.jpg', alt: 'Custom interior plywood and UPVC cabinetry with open living finish', description: 'Wardrobes, modular kitchens, TV units, partitions and cabinetry crafted in quality UPVC and plywood.', benefit: 'Termite-resistant UPVC and durable plywood finishes built to last.' },
  { title: 'Cafe Setups', image: '/images/cafe-modern-wood.jpg', alt: 'Modern cafe interior setup with custom wood counter, seating and pendant lighting', description: 'Turnkey cafe interiors including counters, seating layouts, lighting, false ceilings and custom fabrication.', benefit: 'Cohesive ambiance designed to attract and welcome guests.' },
  { title: 'Workshop Fabrication (MS & SS Works)', image: '/images/fabrication-workshop.webp', alt: 'Manufacturing equipment in an MS and SS fabrication workshop', description: 'Custom MS and SS fabrication including gates, railings, staircases, frames and structural metalwork.', benefit: 'Precision-welded metalwork tailored to your site and specifications.' },
  { title: 'Architectural Visualization', image: '/images/hero-living-room.webp', alt: 'Architectural interior visualization reference', description: 'Explore design ideas visually before deciding on finishes.', benefit: 'A clearer view of the intended design direction.' },
]
