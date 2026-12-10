import type { CSSProperties } from 'react'
import alert from '../../assets/icons/alert.svg'
import arrowDown from '../../assets/icons/arrow-down.svg'
import arrowUp from '../../assets/icons/arrow-up.svg'
import arrowRight from '../../assets/icons/arrow-right.svg'
import arrowUpRight from '../../assets/icons/arrow-up-right.svg'
import asterisk from '../../assets/icons/asterisk.svg'
import check from '../../assets/icons/check.svg'
import chevronDown from '../../assets/icons/chevron-down.svg'
import close from '../../assets/icons/close.svg'
import menu from '../../assets/icons/menu.svg'
import star from '../../assets/icons/star.svg'
import styles from './Icon.module.css'

/**
 * Figma icon geometry: each 24-unit icon frame holds a "Group" at `inset`,
 * and the exported SVG sits inside that group at `pad` (stroke overflow).
 * The SVG is used as a CSS mask so the icon takes `currentColor`, which lets
 * hover states recolour it exactly as the variants in Figma do.
 */
const ICONS = {
  alert: { src: alert, inset: '11.46%', pad: '-4.05%' },
  'arrow-down': { src: arrowDown, inset: '16.67% 20.83%', pad: '-4.69% -7.58% -6.63% -7.58%' },
  'arrow-up': { src: arrowUp, inset: '16.67% 20.83%', pad: '-6.63% -7.58% -4.69% -7.58%' },
  'arrow-right': { src: arrowRight, inset: '20.83% 16.67%', pad: '-7.58% -6.63% -7.58% -4.69%' },
  'arrow-up-right': { src: arrowUpRight, inset: '29.17%', pad: '-7.5% -7.5% -10.61% -10.61%' },
  asterisk: { src: asterisk, inset: '8.33%', pad: '-4%' },
  check: { src: check, inset: '31.25% 20.83% 29.17% 20.83%', pad: '-11.16% -7.58%' },
  'chevron-down': { src: chevronDown, inset: '37.5% 25%', pad: '-17.68% -8.84%' },
  close: { src: close, inset: '25%', pad: '-8.84%' },
  menu: { src: menu, inset: '33.33% 12.5%', pad: '-9.38% -4.17%' },
  star: { src: star, inset: '0', pad: '0' },
} as const

export type IconName = keyof typeof ICONS

interface IconProps {
  name: IconName
  size: number
  className?: string
}

export function Icon({ name, size, className }: IconProps) {
  const icon = ICONS[name]
  const mask = `url(${JSON.stringify(icon.src)})`
  const glyph: CSSProperties = { inset: icon.pad, WebkitMaskImage: mask, maskImage: mask }
  return (
    <span
      className={className ? `${styles.icon} ${className}` : styles.icon}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className={styles.group} style={{ inset: icon.inset }}>
        <span className={styles.glyph} style={glyph} />
      </span>
    </span>
  )
}
