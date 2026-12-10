import { Icon } from '../components/ui/Icon'
import { disciplines } from '../data/about'
import styles from './Marquee.module.css'

function Sequence() {
  return (
    <div className={styles.sequence}>
      {disciplines.map((word, i) => (
        <span key={word} className={styles.item}>
          <span className={i % 2 === 0 ? styles.wordPrimary : styles.wordSecondary}>{word}</span>
          <Icon name="asterisk" size={28} className={styles.asterisk} />
        </span>
      ))}
    </div>
  )
}

/** Endless band of disciplines (two identical sequences translate by -50%). */
export function Marquee() {
  return (
    <section className={styles.marquee} aria-label="Disciplines">
      <ul className="visually-hidden">
        {disciplines.map((word) => (
          <li key={word}>{word}</li>
        ))}
      </ul>
      <div className={styles.track} aria-hidden="true">
        <Sequence />
        <Sequence />
      </div>
    </section>
  )
}
