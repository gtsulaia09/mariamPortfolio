import { profile, profileLinks } from '../../data/site'
import { scrollToSection } from '../../lib/scroll'
import { Monogram, TextLink } from '../ui/primitives'
import { cx } from '../../lib/cx'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={cx('container', styles.inner)}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Monogram size={44} className={styles.monoDesktop} />
            <Monogram size={73.33} className={styles.monoMobile} />
            <div className={styles.brandText}>
              <span className="t-label">{profile.name}</span>
              <span className={cx('t-meta', styles.muted)}>{profile.role}</span>
            </div>
          </div>
          <span className={styles.spacer} aria-hidden="true" />
          <nav className={styles.links} aria-label="Profiles">
            <TextLink href={profileLinks.behance}>Behance</TextLink>
            <TextLink href={profileLinks.linkedin}>LinkedIn</TextLink>
          </nav>
          <TextLink icon="arrow-up" onClick={() => scrollToSection('top')}>
            Back to top
          </TextLink>
        </div>
        <div className={cx('t-meta', styles.bottom)}>
          <p>
            © {profile.year} {profile.name}
            <span className={styles.mobileOnly}> · {profile.location}</span>
          </p>
          <p className={styles.desktopOnly}>{profile.location} · Portfolio archive {profile.archiveNumber}</p>
        </div>
      </div>
    </footer>
  )
}
