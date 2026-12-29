export const projectCategories = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Office',
  'Cafe Setups',
  'Sports Turf',
  'Workshop',
  'Factory',
  'Exterior Painting',
  'Commercial',
  'Residential',
  'Fabrication',
] as const

export type ProjectCategory = typeof projectCategories[number]

export type Project = {
  title: string
  category: ProjectCategory
  image: string
  alt: string
  description: string
}

export const projects: Project[] = [
  { title: 'Nova Turff — Circular Sports Arena (Salem)', category: 'Sports Turf', image: '/images/nova-turff-1.jpg', alt: 'Aerial view of completed Nova Turff circular cricket and football turf arena in Salem', description: 'Completed client project for Nova Turff, Salem — circular MS pole fabrication, full sports netting enclosure, artificial turf, cricket pitch and floodlights.' },
  { title: 'Nova Turff — Field, Goal & Paver Apron', category: 'Sports Turf', image: '/images/nova-turff-2.jpg', alt: 'Ground view of green structural MS poles, goal post, floodlights and paver seating apron at Nova Turff', description: 'Ground-level view of painted green MS structural poles, steel goal post, perimeter lighting towers and interlocking paver seating apron.' },
  { title: 'Nova Turff — Drone Top-Down View', category: 'Sports Turf', image: '/images/nova-turff-3.jpg', alt: 'Top-down drone view of the completed Nova Turff circular enclosure in Salem', description: 'Overhead drone shot showing the circular turf geometry, tensioned perimeter net cables and structural steel ring.' },
  { title: 'Double-height mezzanine cafe', category: 'Cafe Setups', image: '/images/cafe-mezzanine-hall.jpg', alt: 'Double-height cafe interior with stone feature wall, black steel mezzanine staircase and globe ring lighting', description: 'Turnkey large-format cafe combining MS/SS structural mezzanine framing, custom timber counter, stone wall and architectural globe chandeliers.' },
  { title: 'Modern wood & black cafe', category: 'Cafe Setups', image: '/images/cafe-modern-wood.jpg', alt: 'Contemporary coffee shop interior with light oak seating, black track lights and geometric pendants', description: 'Clean cafe layout featuring custom wood bar counter, geometric pendant lighting, black metal frames and warm backlit shelving.' },
  { title: 'Olive & tiled espresso cafe', category: 'Cafe Setups', image: '/images/cafe-olive-counter.jpg', alt: 'Cafe interior with olive-green accent wall, glossy black tiled coffee counter and wood dining tables', description: 'Warm neighbourhood cafe pairing matte olive wall painting, subway-tiled espresso bar, chalkboard menu wall and industrial seating.' },
  { title: 'Industrial espresso bar', category: 'Cafe Setups', image: '/images/cafe-industrial-espresso.jpg', alt: 'Minimal industrial cafe with dark matte ceiling, curved tiled counter and warm wall sconces', description: 'Refined espresso cafe setup with dark acoustic ceiling, curved mosaic counter, warm display shelving and patterned brick flooring.' },
  { title: 'Green wall counter cafe', category: 'Cafe Setups', image: '/images/cafe-green-wall.jpg', alt: 'Cafe setup featuring artificial green feature wall, timber slat ceiling and backlit black menu soffit', description: 'Lively cafe concept combining biophilic green wall paneling, slatted wood false ceiling and integrated menu signage counter.' },
  { title: 'Boutique small cafe setup', category: 'Cafe Setups', image: '/images/cafe-cozy-boutique.jpg', alt: 'Cozy compact cafe with tufted teal bench seating, pastry showcase and warm pendant lights', description: 'Compact turnkey cafe setup designed to maximise seating with built-in bench storage, display counter and warm pendant lighting.' },
  { title: 'Glossy modular kitchen & LED ceiling', category: 'Kitchen', image: '/images/modular-kitchen-gloss.jpg', alt: 'Glossy taupe modular kitchen with black Gola profiles, quartz countertop and LED profile false ceiling', description: 'Completed U-shaped modular kitchen with high-gloss finish, black profile handles, illuminated open shelving, quartz countertop and linear LED false ceiling.' },
  { title: 'White & gold two-storey villa', category: 'Exterior Painting', image: '/images/exterior-gold-white-villa.jpg', alt: 'Two-storey modern villa elevation painted in white and warm gold-beige', description: 'Exterior elevation concept pairing crisp white walls, warm gold-beige accents, stone cladding and landscaped frontage.' },
  { title: 'House renovation before & after (white)', category: 'Exterior Painting', image: '/images/exterior-before-after-white.jpg', alt: 'Before and after exterior painting and renovation of a white modern house', description: 'Complete exterior transformation from an older weathered facade to a bright modern white finish with wood accents.' },
  { title: 'Two-storey makeover before & after', category: 'Exterior Painting', image: '/images/exterior-before-after-beige.jpg', alt: 'Before and after exterior repainting of a two-storey beige and white house', description: 'Before-and-after repainting reference featuring warm taupe bands, crisp white walls and updated balcony finishes.' },
  { title: 'Sage & warm brown elevation', category: 'Exterior Painting', image: '/images/exterior-sage-elevation.jpg', alt: 'Three-storey house exterior painted in sage grey, cream and warm brown', description: 'Contemporary three-storey facade balancing muted sage, cream frames and rich wood-tone vertical panels.' },
  { title: 'White & teal modern elevation', category: 'Exterior Painting', image: '/images/exterior-teal-white.jpg', alt: 'Modern two-storey house exterior painted in white and deep teal', description: 'Bold modern exterior colour combination highlighting recessed architectural frames with deep teal accents.' },
  { title: 'Terracotta roof & cream exterior', category: 'Exterior Painting', image: '/images/exterior-terracotta-roof.jpg', alt: 'Cream exterior house with red terracotta pitched roof and stone compound wall', description: 'Traditional-modern home exterior pairing soft cream walls, terracotta roofing and textured stone compound panels.' },
  { title: 'Exterior colour palette guide', category: 'Exterior Painting', image: '/images/exterior-colour-palette.jpg', alt: 'Six exterior house colour palette ideas including coral, grey, blue, green and cream', description: 'Side-by-side comparison of six popular exterior paint schemes for residential homes.' },
  { title: 'Open-plan living & staircase', category: 'Living Room', image: '/images/interior-open-plan-living.jpg', alt: 'Bright open-plan modern living room with floating wood and glass staircase', description: 'Open-plan living and dining interior featuring a floating timber staircase, glass balustrade, warm recessed lighting and neutral finishes.' },
  { title: 'Apartment living & kitchen', category: 'Kitchen', image: '/images/interior-apartment-kitchen.jpg', alt: 'Contemporary apartment living room and modular kitchen with glossy stretch ceiling', description: 'Compact contemporary living room paired with an L-shaped modular kitchen, warm wood backsplash and ambient cove lighting.' },
  { title: 'Wooden slat feature lounge', category: 'Living Room', image: '/images/interior-slat-living-room.jpg', alt: 'Modern living room with vertical wooden slat partition, stone wall and sculptural wall art', description: 'Refined living space with a floor-to-ceiling timber slat divider, natural stone wall, bronze artwork and marble coffee table.' },
  { title: 'Warm wood cove living room', category: 'Residential', image: '/images/interior-wood-cove-living.jpg', alt: 'Rustic-modern living room with wood-panelled cove ceiling and Venetian blinds', description: 'Cosy residential living room combining timber-lined cove lighting, charcoal accent walls, custom shelving and wide-plank flooring.' },
  { title: 'Ambient blue cove lounge', category: 'Commercial', image: '/images/interior-blue-cove-lounge.jpg', alt: 'Contemporary media lounge with cool blue cove ceiling lighting and wall-mounted TV unit', description: 'Sleek lounge concept styled with layered ceiling lighting, minimalist media console and vibrant accent seating.' },
  { title: 'Duplex TV & stair lounge', category: 'Residential', image: '/images/interior-staircase-tv-lounge.jpg', alt: 'Duplex living room with floating wooden staircase and long wall-mounted media unit', description: 'Balanced duplex living room layout connecting the floating staircase, modular kitchen island and full-width media wall.' },
  { title: 'Modern living interior', category: 'Living Room', image: '/images/living-room-design.webp', alt: 'Modern living room with a custom TV unit', description: 'A warm living-room concept with integrated storage and layered lighting.' },
  { title: 'Premium bedroom', category: 'Bedroom', image: '/images/bedroom-design.webp', alt: 'Contemporary bedroom with a padded headboard', description: 'A calm bedroom concept centered on soft finishes and considered lighting.' },
  { title: 'Modular kitchen', category: 'Kitchen', image: '/images/modular-kitchen.webp', alt: 'Modular kitchen with an island counter and integrated storage', description: 'A practical kitchen concept with generous preparation and storage space.' },
  { title: 'Office workspace', category: 'Office', image: '/images/office-interior.webp', alt: 'Contemporary interior foyer with lounge seating', description: 'An interior planning reference for a welcoming shared workspace.' },
  { title: 'Workshop craftsmanship', category: 'Workshop', image: '/images/fabrication-workshop.webp', alt: 'Machinery inside a manufacturing workshop', description: 'A workshop image from the supplied reference brochure.' },
  { title: 'Factory workspace', category: 'Factory', image: '/images/project-office-workspace.webp', alt: 'Factory workspace from the supplied reference brochure', description: 'A factory workspace image from the supplied reference brochure.' },
  { title: 'Exterior refresh', category: 'Exterior Painting', image: '/images/exterior-painting.webp', alt: 'House exterior painting in progress', description: 'An exterior painting reference showing a home refresh in progress.' },
  { title: 'Contemporary commercial interior', category: 'Commercial', image: '/images/commercial-interior.webp', alt: 'Contemporary interior with layered ceiling lighting', description: 'A spacious commercial-interior concept with a layered ceiling treatment.' },
  { title: 'Residential living space', category: 'Residential', image: '/images/hero-living-room.webp', alt: 'Bright residential living room with warm wood details', description: 'A residential living-room image supplied as a design reference.' },
  { title: 'Custom fabrication reference', category: 'Fabrication', image: '/images/project-custom-fabrication.webp', alt: 'Workshop finishing machinery from the supplied reference brochure', description: 'Workshop machinery from the supplied brochure; no gate photograph was included.' },
  { title: 'Interior design study', category: 'Living Room', image: '/images/interior-design-service.webp', alt: 'Living room interior study from a supplied design reference', description: 'A cropped interior-design reference illustrating a warm residential palette.' },
  { title: 'Interior painting reference', category: 'Residential', image: '/images/interior-painting.webp', alt: 'Interior wall painting in progress', description: 'An interior painting reference supplied with the project images.' },
  { title: 'Residential bath concept', category: 'Residential', image: '/images/bathroom-design.webp', alt: 'Small bathroom reference image from a supplied design collage', description: 'A small bathroom image cropped from a supplied design collage.' },
]
