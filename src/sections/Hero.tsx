import atmos1 from '../assets/figma/hero-atmos-1.svg'
import atmos2 from '../assets/figma/hero-atmos-2.svg'
import mAtmos1 from '../assets/figma/m-hero-atmos-1.svg'
import mAtmos2 from '../assets/figma/m-hero-atmos-2.svg'
import { IdBadge } from '../components/hero/IdBadge'
import { Icon } from '../components/ui/Icon'
import { cx } from '../lib/cx'
import { profile } from '../data/site'
import { scrollToSection } from '../lib/scroll'
import styles from './Hero.module.css'

export function Hero() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-title" tabIndex={-1}>
      <div className={styles.stage}>
        <img className={cx(styles.atmos, styles.atmosD1)} src={atmos1} alt="" aria-hidden="true" />
        <img className={cx(styles.atmos, styles.atmosD2)} src={atmos2} alt="" aria-hidden="true" />
        <img className={cx(styles.atmos, styles.atmosM1)} src={mAtmos1} alt="" aria-hidden="true" />
        <img className={cx(styles.atmos, styles.atmosM2)} src={mAtmos2} alt="" aria-hidden="true" />

        <span className={cx(styles.rule, styles.ruleLeft)} aria-hidden="true" />
        <span className={cx(styles.rule, styles.ruleRight)} aria-hidden="true" />

        <div className={styles.identity}>
          <p className="t-label">{profile.name}</p>
          <p className={cx('t-label', 'gold')}>{profile.role}</p>
        </div>

        <IdBadge className={styles.badge} />

        <h1 id="hero-title" className={styles.headline}>
          <span className={styles.line}>Design with</span>
          <span className={cx(styles.line, styles.accent)}>a point of view.</span>
        </h1>

        <p className={cx(styles.statement, styles.statementDesktop)}>
          Graphic designer and brand creative based in Tbilisi. I shape visual identities, illustration and campaign
          visuals — and keep them consistent from the first concept to the final file.
        </p>
        <p className={cx(styles.statement, styles.statementMobile)}>
          Graphic designer and brand creative based in Tbilisi — shaping identities, illustration and campaign visuals,
          consistent from first concept to final file.
        </p>

        <button type="button" className={styles.scroll} onClick={() => scrollToSection('archive')}>
          <span className={cx('t-meta', styles.scrollText)}>Scroll to explore</span>
          <span className={styles.scrollLine} aria-hidden="true" />
          <Icon name="arrow-down" size={16} className={styles.scrollIcon} />
        </button>
      </div>
    </section>
  )
}
