import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { navItems, profile, profileLinks, type SectionId } from '../../data/site'
import { useActiveSection, useEscape, useMediaQuery } from '../../lib/hooks'
import { scrollToSection } from '../../lib/scroll'
import { Icon } from '../ui/Icon'
import { Monogram, Star, TextLink } from '../ui/primitives'
import { cx } from '../../lib/cx'
import menuAtmos from '../../assets/figma/menu-atmos.svg'
import styles from './Nav.module.css'

const SECTION_IDS = navItems.map((item) => item.target)

export function Nav() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const go = (target: SectionId) => scrollToSection(target)

  const closeMenu = useCallback(() => {
    setMenuOpen(false)
    menuButtonRef.current?.focus({ preventScroll: true })
  }, [])

  // The overlay only exists on the mobile layout.
  if (isDesktop && menuOpen) setMenuOpen(false)

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.inner}>
          <button type="button" className={styles.brand} onClick={() => go('top')} aria-label={`${profile.name} — back to top`}>
            <Monogram size={isDesktop ? 73.33 : 66} />
            <span className="t-nav">{profile.name}</span>
          </button>

          {isDesktop ? (
            <nav aria-label="Primary">
              <ul className={styles.links}>
                {navItems.map((item) => (
                  <li key={item.target}>
                    <button
                      type="button"
                      className={cx(styles.link, active === item.target && styles.linkActive)}
                      aria-current={active === item.target ? 'location' : undefined}
                      onClick={() => go(item.target)}
                    >
                      <span className={styles.linkRow}>
                        <Star size={10} className={styles.linkStar} />
                        <span className="t-nav">{item.label}</span>
                      </span>
                      <span className={styles.linkUnderline} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ) : (
            <button
              ref={menuButtonRef}
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="t-nav">Menu</span>
              <Icon name="menu" size={20} />
            </button>
          )}
        </div>
      </header>

      {!isDesktop && menuOpen ? (
        <MobileMenu
          onClose={closeMenu}
          onNavigate={(target) => {
            setMenuOpen(false)
            // Let the overlay unmount (and body scroll unlock) before scrolling.
            requestAnimationFrame(() => scrollToSection(target))
          }}
        />
      ) : null}
    </>
  )
}

interface MobileMenuProps {
  onClose: () => void
  onNavigate: (target: SectionId) => void
}

function MobileMenu({ onClose, onNavigate }: MobileMenuProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  useEscape(true, onClose)

  // Lock page scroll and move focus into the dialog.
  useEffect(() => {
    document.body.classList.add('is-locked')
    dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    return () => document.body.classList.remove('is-locked')
  }, [])

  // Keep Tab / Shift+Tab inside the dialog.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusables = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (focusables.length === 0) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div
      ref={dialogRef}
      id="mobile-menu"
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      onKeyDown={onKeyDown}
    >
      <img className={styles.overlayAtmos} src={menuAtmos} alt="" aria-hidden="true" width={600} height={600} />
      <div className={styles.overlayContent}>
        <div className={styles.overlayHeader}>
          <button type="button" className={styles.brand} onClick={() => onNavigate('top')} aria-label={`${profile.name} — back to top`}>
            <Monogram size={66} />
            <span className="t-nav">{profile.name}</span>
          </button>
          <button type="button" className={styles.closeButton} onClick={onClose} data-autofocus>
            <span className="t-nav">Close</span>
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav aria-label="Primary" className={styles.overlayNav}>
          <ul>
            {navItems.map((item, i) => (
              <li key={item.target}>
                <button type="button" className={styles.overlayLink} onClick={() => onNavigate(item.target)}>
                  <span className={cx('t-meta', styles.overlayIndex)}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.overlayLabel}>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.overlaySpacer} />

        <div className={styles.overlayProfiles}>
          <TextLink href={profileLinks.behance}>Behance</TextLink>
          <TextLink href={profileLinks.linkedin}>LinkedIn</TextLink>
        </div>
        <p className={cx('t-meta', styles.overlayNote)}>Available for freelance &amp; full-time</p>
      </div>
    </div>
  )
}
