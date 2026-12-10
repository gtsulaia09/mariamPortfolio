import workSunspot from '../assets/figma/work-sunspot.jpg'
import workWildnest from '../assets/figma/work-wildnest.jpg'
import workChess from '../assets/figma/work-chess.jpg'
import workMelt from '../assets/figma/work-melt.jpg'
import workNewyear from '../assets/figma/work-newyear.jpg'
import workSummer from '../assets/figma/work-summer.jpg'
import mediaWildnest from '../assets/figma/media-wildnest.jpg'
import mediaMelt from '../assets/figma/media-melt.jpg'
import mediaChess from '../assets/figma/media-chess.jpg'
import mediaNewyear from '../assets/figma/media-newyear.jpg'
import featureSunspot from '../assets/figma/feature-sunspot.jpg'
import featureSunspotMenus from '../assets/figma/feature-sunspot-menus.jpg'

/** Position of an archive preview on its stage, in stage pixels (see Archive.module.css). */
export interface StageRect {
  x: number
  y: number
  w: number
  h: number
}

export interface ArchiveProject {
  index: string
  title: string
  /** Short caption used on the mobile stage, where space is tight. */
  shortTitle?: string
  category: string
  url: string
  image: string
  desktop: StageRect
  mobile: StageRect
}

/** "The Archive" — six published Behance projects. Positions are the Figma frame coordinates. */
export const archiveProjects: ArchiveProject[] = [
  {
    index: '01',
    title: 'SUNSPOT',
    category: 'Café Brand Identity',
    url: 'https://www.behance.net/gallery/255812489/SUNSPOT-Caf-Brand-Identity',
    image: workSunspot,
    desktop: { x: 104, y: 240, w: 380, h: 250 },
    mobile: { x: 20, y: 270, w: 200, h: 140 },
  },
  {
    index: '02',
    title: 'WILD NEST',
    category: 'Brand Identity',
    url: 'https://www.behance.net/gallery/256251401/WILD-NEST-Brand-Identity',
    image: workWildnest,
    desktop: { x: 566, y: 180, w: 230, h: 300 },
    mobile: { x: 236, y: 270, w: 134, h: 176 },
  },
  {
    index: '03',
    title: 'Chess of Emotions',
    category: 'Illustration',
    url: 'https://www.behance.net/gallery/256609729/Chess-of-Emotions-Character-Illustration-Series',
    image: workChess,
    desktop: { x: 836, y: 300, w: 250, h: 330 },
    mobile: { x: 20, y: 500, w: 150, h: 200 },
  },
  {
    index: '04',
    title: 'MELT',
    category: 'Social Media Identity',
    url: 'https://www.behance.net/gallery/256144543/MELT-Social-Media-Visual-Identity',
    image: workMelt,
    desktop: { x: 300, y: 560, w: 360, h: 240 },
    mobile: { x: 190, y: 520, w: 180, h: 124 },
  },
  {
    index: '05',
    title: 'New Year Across Georgia',
    shortTitle: 'New Year',
    category: 'Illustration',
    url: 'https://www.behance.net/gallery/255588235/New-Year-Across-Georgia',
    image: workNewyear,
    desktop: { x: 1120, y: 500, w: 220, h: 290 },
    mobile: { x: 40, y: 760, w: 130, h: 170 },
  },
  {
    index: '06',
    title: 'Slow Summer Evening',
    category: 'Illustration',
    url: 'https://www.behance.net/gallery/256484579',
    image: workSummer,
    desktop: { x: 1136, y: 170, w: 224, h: 150 },
    mobile: { x: 196, y: 760, w: 174, h: 122 },
  },
]

export interface FeaturedProject {
  index: string
  title: string
  subtitle: string
  disciplines: string
  description: string
  url: string
  image: string
  supportingImage: string
}

export const featuredProject: FeaturedProject = {
  index: '01',
  title: 'SUNSPOT',
  subtitle: 'Café Brand Identity',
  disciplines: 'Brand Identity · Packaging · Print',
  description:
    'A bright, welcoming café identity built around coffee, sunlight and everyday moments — carried across packaging, print and the café environment.',
  url: 'https://www.behance.net/gallery/255812489/SUNSPOT-Caf-Brand-Identity',
  image: featureSunspot,
  supportingImage: featureSunspotMenus,
}

export interface WorkProject {
  index: string
  category: string
  extra: string
  title: string
  description: string
  /** Shorter copy used by the mobile (390) frame in Figma. */
  mobile?: { category?: string; description?: string }
  url: string
  image: string
}

export const workProjects: Record<'wildnest' | 'melt' | 'chess' | 'newyear', WorkProject> = {
  wildnest: {
    index: '02',
    category: 'Brand Identity',
    extra: 'Team project · 4 designers',
    title: 'WILD NEST',
    description:
      'A grounded, nature-led identity — logo system, packaging, signage and social. Created together with a team of four designers.',
    mobile: {
      description:
        'A grounded, nature-led identity — logo system, packaging, signage and social, created with a team of four.',
    },
    url: 'https://www.behance.net/gallery/256251401/WILD-NEST-Brand-Identity',
    image: mediaWildnest,
  },
  melt: {
    index: '04',
    category: 'Social Media Visual Identity',
    extra: 'Campaign templates',
    title: 'MELT',
    description: 'An appetite-first social identity with type-led headlines and warm, punchy post templates.',
    mobile: {
      category: 'Social Media Identity',
      description: 'An appetite-first social identity with type-led headlines and warm, punchy templates.',
    },
    url: 'https://www.behance.net/gallery/256144543/MELT-Social-Media-Visual-Identity',
    image: mediaMelt,
  },
  chess: {
    index: '03',
    category: 'Illustration · Character Design',
    extra: 'Poster series',
    title: 'Chess of Emotions',
    description:
      'Six chess pieces, six human emotions — a character illustration series designed as collectible posters.',
    mobile: {
      category: 'Illustration',
      description: 'Six chess pieces, six human emotions — a character illustration series.',
    },
    url: 'https://www.behance.net/gallery/256609729/Chess-of-Emotions-Character-Illustration-Series',
    image: mediaChess,
  },
  newyear: {
    index: '05',
    category: 'Illustration',
    extra: 'Editorial series',
    title: 'New Year Across Georgia',
    description: 'Four Georgian places. Four New Year scenes. No names — only visual clues.',
    url: 'https://www.behance.net/gallery/255588235/New-Year-Across-Georgia',
    image: mediaNewyear,
  },
}

/** Desktop shows two staggered columns; mobile stacks in this order. */
export const workColumns = {
  a: [workProjects.wildnest, workProjects.melt],
  b: [workProjects.chess, workProjects.newyear],
  stacked: [workProjects.wildnest, workProjects.chess, workProjects.melt, workProjects.newyear],
}
