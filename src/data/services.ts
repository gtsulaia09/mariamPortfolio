import art01 from '../assets/figma/card-art-01.svg'
import art02 from '../assets/figma/card-art-02.svg'
import art03 from '../assets/figma/card-art-03.svg'
import art04 from '../assets/figma/card-art-04.svg'
import art01Sharp from '../assets/figma/card-art-01-sharp.svg'
import art02Sharp from '../assets/figma/card-art-02-sharp.svg'
import art03Sharp from '../assets/figma/card-art-03-sharp.svg'
import art04Sharp from '../assets/figma/card-art-04-sharp.svg'

export type ServiceId = 'illustration' | 'branding' | 'art-direction' | 'project-management'

export interface Service {
  id: ServiceId
  index: string
  title: string
  /** Illustrative starting price in USD, as shown in the design. */
  priceFrom: number
  description: string
  deliverables: string[]
  art: { soft: string; sharp: string }
}

export const services: Service[] = [
  {
    id: 'illustration',
    index: '01',
    title: 'Illustration & Graphic Design',
    priceFrom: 100,
    description: 'Expressive illustration and graphic design for campaigns, editorial and print.',
    deliverables: [
      'Custom illustrations',
      'Editorial illustrations',
      'Poster design',
      'Campaign graphics',
      'Social media visuals',
      'Digital & print design',
    ],
    art: { soft: art01, sharp: art01Sharp },
  },
  {
    id: 'branding',
    index: '02',
    title: 'Branding & Visual Identity',
    priceFrom: 350,
    description: 'A distinctive identity system — from the first mark to brand guidelines.',
    deliverables: [
      'Logo design',
      'Brand identity development',
      'Colour & typography systems',
      'Graphic elements & applications',
      'Packaging design concepts',
      'Brand guidelines',
    ],
    art: { soft: art02, sharp: art02Sharp },
  },
  {
    id: 'art-direction',
    index: '03',
    title: 'Art Direction',
    priceFrom: 300,
    description: 'Clear creative concepts and visual direction for campaigns and brands.',
    deliverables: [
      'Creative concept development',
      'Visual direction & moodboards',
      'Campaign visual concepts',
      'Brand storytelling',
      'Design direction',
      'Visual consistency',
    ],
    art: { soft: art03, sharp: art03Sharp },
  },
  {
    id: 'project-management',
    index: '04',
    title: 'Creative Project Management',
    priceFrom: 250,
    description: 'Organised creative workflows that keep projects on brief and on time.',
    deliverables: [
      'Creative project planning',
      'Design brief organisation',
      'Deliverable coordination',
      'Timeline planning',
      'Feedback coordination',
      'Visual quality control',
    ],
    art: { soft: art04, sharp: art04Sharp },
  },
]

export const formatPrice = (usd: number) => `$${usd.toLocaleString('en-US')}`
