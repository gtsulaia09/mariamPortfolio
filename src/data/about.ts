import symbolConsistency from '../assets/figma/symbol-consistency.svg'
import symbolDirection from '../assets/figma/symbol-direction.svg'
import symbolCommunication from '../assets/figma/symbol-communication.svg'
import symbolCoordination from '../assets/figma/symbol-coordination.svg'

export interface ValueCard {
  index: string
  title: string
  description: string
  symbol: string
}

export const valueCards: ValueCard[] = [
  {
    index: '01',
    title: 'Brand Consistency',
    description:
      'Building cohesive visual systems that strengthen brand recognition and maintain consistency across every touchpoint.',
    symbol: symbolConsistency,
  },
  {
    index: '02',
    title: 'Creative Direction',
    description:
      'Translating creative briefs into distinctive concepts, compelling visual narratives, and consistent art direction.',
    symbol: symbolDirection,
  },
  {
    index: '03',
    title: 'Visual Communication',
    description: 'Making ideas easier to understand and more memorable through purposeful visual communication.',
    symbol: symbolCommunication,
  },
  {
    index: '04',
    title: 'Creative Project Coordination',
    description:
      'Supporting structured creative workflows, thoughtful planning, and consistent execution from concept to delivery.',
    symbol: symbolCoordination,
  },
]

export interface Credential {
  kicker: string
  title: string
  detail: string
}

export const credentials: Credential[] = [
  {
    kicker: 'Now',
    title: 'Graphic Designer',
    detail: 'National Center for Teacher Professional Development · 2026 –',
  },
  {
    kicker: 'Previously',
    title: 'MEAMA',
    detail: 'Junior Graphic Designer · Social Media Content Creator · 2026',
  },
  {
    kicker: 'Education',
    title: 'IT Academy STEP — Graphic Design',
    detail: 'Ilia State University — BBA Finance · 2024 – 2028',
  },
  {
    kicker: 'Certified',
    title: 'Adobe Certified Professional',
    detail: 'Visual Design · ACA Illustrator · ACA Photoshop · HubSpot Digital Marketing',
  },
]

export type ToolId = 'illustrator' | 'photoshop' | 'figma'

export interface Tool {
  id: ToolId
  name: string
  skill: string
  /** Two-letter mark for the Adobe apps; Figma uses its glyph. */
  mark?: string
}

export const tools: Tool[] = [
  { id: 'illustrator', name: 'Illustrator', skill: 'Logos · vector art', mark: 'Ai' },
  { id: 'photoshop', name: 'Photoshop', skill: 'Mockups · retouching', mark: 'Ps' },
  { id: 'figma', name: 'Figma', skill: 'UI design · prototypes' },
]

export const disciplines = [
  'Graphic Design',
  'Branding',
  'Visual Identity',
  'Illustration',
  'Art Direction',
  'Creative Project Management',
]
