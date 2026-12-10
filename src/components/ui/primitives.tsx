import type { AnchorHTMLAttributes, ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import { cx, externalProps } from '../../lib/cx'
import styles from './primitives.module.css'


/* ---------------------------------------------------------------- Monogram */

interface MonogramProps {
  /** Diameter in px. Border width and type scale with it, as in the Figma component. */
  size: number
  className?: string
}

export function Monogram({ size, className }: MonogramProps) {
  const style = {
    '--mono-size': `${size}px`,
  } as CSSProperties
  return (
    <span className={cx(styles.monogram, className)} style={style} aria-hidden="true">
      ms
    </span>
  )
}

/* ------------------------------------------------------------------ Button */

type ButtonVariant = 'primary' | 'ghost'

interface ButtonBaseProps {
  variant?: ButtonVariant
  icon?: IconName
  block?: boolean
  children: ReactNode
  className?: string
}

type ButtonAsButton = ButtonBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }
type ButtonAsLink = ButtonBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & { href: string }

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const { variant = 'primary', icon = 'arrow-up-right', block, children, className, ...rest } = props
  const classes = cx(styles.button, styles[variant], block && styles.block, className)
  const content = (
    <>
      <span className="t-button">{children}</span>
      <Icon name={icon} size={18} />
    </>
  )
  if (typeof rest.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={classes} {...externalProps(anchorProps.href)} {...anchorProps}>
        {content}
      </a>
    )
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  )
}

/* ---------------------------------------------------------------- TextLink */

interface TextLinkBaseProps {
  icon?: IconName
  children: ReactNode
  className?: string
}

type TextLinkAsButton = TextLinkBaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }
type TextLinkAsLink = TextLinkBaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & { href: string }

export function TextLink(props: TextLinkAsButton | TextLinkAsLink) {
  const { icon = 'arrow-up-right', children, className, ...rest } = props
  const content = (
    <>
      <span className={styles.textLinkRow}>
        <span className="t-label">{children}</span>
        <Icon name={icon} size={16} />
      </span>
      <span className={styles.underline} aria-hidden="true" />
    </>
  )
  if (typeof rest.href === 'string') {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>
    return (
      <a className={cx(styles.textLink, className)} {...externalProps(anchorProps.href)} {...anchorProps}>
        {content}
      </a>
    )
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type="button" className={cx(styles.textLink, className)} {...buttonProps}>
      {content}
    </button>
  )
}

/* ------------------------------------------------------------ SectionLabel */

interface SectionLabelProps {
  label: string
  meta?: string
  gap?: 16 | 24
  className?: string
}

export function SectionLabel({ label, meta, gap = 16, className }: SectionLabelProps) {
  return (
    <div className={cx(styles.sectionLabel, className)} style={{ gap }}>
      <span className={cx('t-label', styles.sectionLabelText)}>{label}</span>
      <span className={styles.rule} aria-hidden="true" />
      {meta ? <span className={cx('t-meta', styles.sectionLabelMeta)}>{meta}</span> : null}
    </div>
  )
}

/* -------------------------------------------------------------- Atmosphere */

interface AtmosphereProps {
  src: string
  /** Position and size in px relative to the section, as in Figma. */
  x: number
  y: number
  w: number
  h: number
  className?: string
}

/** Decorative radial glow ellipse exported from Figma. */
export function Atmosphere({ src, x, y, w, h, className }: AtmosphereProps) {
  return (
    <img
      className={cx(styles.atmosphere, className)}
      src={src}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      style={{ left: x, top: y, width: w, height: h }}
      loading="lazy"
      decoding="async"
    />
  )
}

/* ------------------------------------------------------------------- Star */

export function Star({ size, className }: { size: number; className?: string }) {
  return <Icon name="star" size={size} className={cx(styles.star, className)} />
}
