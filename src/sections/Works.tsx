import worksAtmos1 from '../assets/figma/works-atmos-1.svg'
import worksAtmos2 from '../assets/figma/works-atmos-2.svg'
import { Icon } from '../components/ui/Icon'
import { Button, SectionLabel, Star, TextLink } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { featuredProject, workColumns, type WorkProject } from '../data/projects'
import { profileLinks } from '../data/site'
import styles from './Works.module.css'

export function Works() {
  const f = featuredProject
  return (
    <section id="works" className={styles.works} aria-labelledby="works-title">
      <img className={cx(styles.atmos, styles.atmos1)} src={worksAtmos1} alt="" aria-hidden="true" />
      <img className={cx(styles.atmos, styles.atmos2)} src={worksAtmos2} alt="" aria-hidden="true" />

      <div className={cx('container', styles.inner)}>
        <SectionLabel label="/06 — Selected Works" meta="05 projects · original Behance work" gap={24} />

        <div className={styles.intro}>
          <h2 id="works-title" className={styles.heading}>
            Selected projects, <span className={styles.accent}>thoughtful ideas</span> &amp; distinctive visual
            experiences.
          </h2>
          <p className={styles.introText}>
            A curated selection of identity systems, packaging, illustration and social campaigns — the original
            Behance work, shown as it was made.
          </p>
        </div>

        <article className={styles.featured} aria-labelledby="featured-title">
          <a
            className={styles.featuredMedia}
            href={f.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${f.title} — ${f.subtitle}. View on Behance (opens in a new tab).`}
          >
            <span className={styles.mediaImage}>
              <img src={f.image} alt="" loading="lazy" decoding="async" />
            </span>
            <span className={styles.chip} aria-hidden="true">
              <span className="t-label">View on Behance</span>
              <Icon name="arrow-up-right" size={14} />
            </span>
          </a>

          <div className={styles.featuredInfo}>
            <div className={styles.featuredText}>
              <p className={cx('t-meta', 'gold')}>
                {f.index} — Featured<span className={styles.mobileOnly}> · {f.subtitle}</span>
              </p>
              <h3 id="featured-title" className={styles.featuredTitle}>
                {f.title}
              </h3>
              <p className={cx(styles.featuredSubtitle, styles.desktopOnly)}>{f.subtitle}</p>
              <p className={cx('t-label', styles.desktopOnly)}>{f.disciplines}</p>
              <p className={styles.bodySecondary}>{f.description}</p>
              <TextLink href={f.url}>View on Behance</TextLink>
            </div>
            <img
              className={styles.supporting}
              src={f.supportingImage}
              alt="SUNSPOT café menus and printed collateral"
              loading="lazy"
              decoding="async"
            />
          </div>
        </article>

        <div className={styles.grid}>
          <ul className={styles.column}>
            {workColumns.a.map((p) => (
              <li key={p.index}>
                <WorkCard project={p} />
              </li>
            ))}
          </ul>
          <ul className={cx(styles.column, styles.columnB)}>
            {workColumns.b.map((p) => (
              <li key={p.index}>
                <WorkCard project={p} />
              </li>
            ))}
          </ul>
          <ul className={styles.stacked}>
            {workColumns.stacked.map((p) => (
              <li key={p.index}>
                <WorkCard project={p} />
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cta}>
          <p className={cx('t-meta', styles.muted)}>More in the archive — 7 published projects</p>
          <span className={styles.rule} aria-hidden="true" />
          <Button variant="ghost" href={profileLinks.behance} className={styles.ctaButton}>
            View full archive on Behance
          </Button>
          <TextLink href={profileLinks.behance} className={styles.ctaLink}>
            View full archive on Behance
          </TextLink>
        </div>
      </div>
    </section>
  )
}

function WorkCard({ project }: { project: WorkProject }) {
  return (
    <article className={styles.card}>
      <a
        className={styles.cardMedia}
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
      >
        <span className={styles.mediaImage}>
          <img src={project.image} alt="" loading="lazy" decoding="async" />
        </span>
      </a>
      <div className={styles.cardInfo}>
        <p className={styles.cardMeta}>
          <span className={cx('t-meta', 'gold')}>{project.index}</span>
          <span className={cx('t-label', styles.cardCategory)}>
            <span className={styles.desktopText}>{project.category}</span>
            <span className={styles.mobileText}>{project.mobile?.category ?? project.category}</span>
          </span>
          <Star size={8} />
          <span className={cx('t-meta', styles.muted)}>{project.extra}</span>
        </p>
        <h3 className={styles.cardTitle}>{project.title}</h3>
        <p className={styles.bodySecondary}>
          <span className={styles.desktopText}>{project.description}</span>
          <span className={styles.mobileText}>{project.mobile?.description ?? project.description}</span>
        </p>
        <a
          className={styles.cardLink}
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${project.title} on Behance (opens in a new tab)`}
        >
          <span className={styles.cardLinkRow}>
            <span className="t-label">View on Behance</span>
            <Icon name="arrow-up-right" size={16} />
          </span>
          <span className={styles.cardLinkUnderline} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
