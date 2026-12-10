import { Monogram, SectionLabel } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { valueCards, type ValueCard as ValueCardData } from '../data/about'
import { profile } from '../data/site'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={cx('container', styles.inner)}>
        <SectionLabel label="/03 — About" meta={profile.location} />

        <div className={styles.row}>
          <div className={styles.intro}>
            <h2 id="about-title" className={styles.heading}>
              More than visuals.{' '}
              <span className={styles.accent}>A creative perspective.</span>
            </h2>
            <p className={cx(styles.body, styles.bodyDesktop)}>
              I’m Mariam — a graphic designer working across branding, illustration and visual identity. I turn briefs
              into clear creative concepts, keep every touchpoint consistent, and bring an organised, collaborative way
              of working from first idea to final file.
            </p>
            <p className={cx(styles.body, styles.bodyMobile)}>
              I’m Mariam — a graphic designer working across branding, illustration and visual identity. I turn briefs
              into clear creative concepts, keep every touchpoint consistent, and work in an organised, collaborative
              way from first idea to final file.
            </p>
            <div className={styles.signature}>
              <Monogram size={44} />
              <div className={styles.signatureText}>
                <span className="t-label">{profile.name}</span>
                <span className={cx('t-meta', styles.muted)}>{profile.role}</span>
              </div>
            </div>
          </div>

          <ul className={styles.cards} aria-label="How I work">
            {valueCards.map((card) => (
              <li key={card.index} className={styles.cardSlot}>
                <ValueCard card={card} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function ValueCard({ card }: { card: ValueCardData }) {
  return (
    <article className={styles.card}>
      <span className={styles.glow} aria-hidden="true" />
      <div className={styles.cardTop}>
        <span className={cx('t-meta', 'gold')}>{card.index}</span>
        <img className={styles.symbol} src={card.symbol} alt="" width={40} height={40} aria-hidden="true" />
      </div>
      <div className={styles.cardSpacer} />
      <h3 className={styles.cardTitle}>{card.title}</h3>
      <p className={styles.cardText}>{card.description}</p>
      <span className={styles.accentLine} aria-hidden="true" />
    </article>
  )
}
