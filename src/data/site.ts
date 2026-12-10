/** Static site content shared across sections. All copy comes from the Figma file. */

export const profile = {
  name: 'Mariam Sikmashvili',
  firstName: 'Mariam',
  lastName: 'Sikmashvili',
  role: 'Graphic Designer & Brand Creative',
  location: 'Tbilisi, Georgia',
  locationShort: 'Tbilisi · GE',
  availability: 'Open to freelance & full-time work',
  archiveNumber: 'Nº 019',
  year: 2026,
} as const

export const profileLinks = {
  behance: 'https://www.behance.net/mariamisikmash',
  linkedin: 'https://www.linkedin.com/in/mariam-sikmashvili-a6ab3534a/',
} as const

export type SectionId = 'top' | 'archive' | 'about' | 'experience' | 'works' | 'services' | 'contact' | 'inquiry'

export interface NavItem {
  label: string
  target: SectionId
}

export const navItems: NavItem[] = [
  { label: 'Projects', target: 'works' },
  { label: 'Services & Pricing', target: 'services' },
  { label: 'Contact', target: 'contact' },
]
