import type { CSSProperties } from 'react'
import archiveAtmos from '../assets/figma/archive-atmos.svg'
import { Icon } from '../components/ui/Icon'
import { SectionLabel, Star } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { archiveProjects, type ArchiveProject, type StageRect } from '../data/projects'
import { useCoarsePointer } from '../lib/hooks'
import styles from './Archive.module.css'

/** Stage boxes, in Figma frame coordinates, that the previews are laid out on. */
const DESKTOP_STAGE = { x: 80, y: 150, w: 1280, h: 700 }
const MOBILE_STAGE = { x: 20, y: 240, w: 350, h: 700 }

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(4)}%`

function rectVars(prefix: 'd' | 'm', rect: StageRect, stage: typeof DESKTOP_STAGE) {
  return {
    [`--${prefix}x`]: pct(rect.x - stage.x, stage.w),
    [`--${prefix}y`]: pct(rect.y - stage.y, stage.h),
    [`--${prefix}w`]: pct(rect.w, stage.w),
    [`--${prefix}h`]: pct(rect.h, stage.h),
  }
}

export function Archive() {
  const touch = useCoarsePointer()

  return (
    <section id="archive" className={styles.archive} aria-labelledby="archive-title">
      <div className={cx('container', styles.inner)}>
        <img className={styles.atmos} src={archiveAtmos} alt="" aria-hidden="true" />

        <SectionLabel label="/02 — The Archive" meta="6 published projects · Behance" className={styles.label} />

        <ul className={styles.stage} aria-label="Published projects">
          {archiveProjects.map((project) => (
            <li key={project.index} className={styles.slot} style={slotStyle(project)}>
              <ArchivePreview project={project} />
            </li>
          ))}
        </ul>

        <h2 id="archive-title" className={styles.heading}>
          Recent work,
          <br />
          <span className={styles.headingAccent}>{touch ? 'in focus.' : 'slightly out of focus.'}</span>
        </h2>

        <p className={cx('t-meta', styles.hint)}>
          {touch
            ? 'Tap a project to open it on Behance ↗'
            : 'Hover to bring a project into focus · click to open it on Behance ↗'}
        </p>
      </div>
    </section>
  )
}

function slotStyle(project: ArchiveProject) {
  return {
    ...rectVars('d', project.desktop, DESKTOP_STAGE),
    ...rectVars('m', project.mobile, MOBILE_STAGE),
  } as CSSProperties
}

function ArchivePreview({ project }: { project: ArchiveProject }) {
  return (
    <a
      className={styles.preview}
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — ${project.category}. Opens on Behance in a new tab.`}
    >
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.selectFrame} aria-hidden="true" />
      <span className={styles.image}>
        <img src={project.image} alt="" loading="lazy" decoding="async" />
      </span>
      <span className={cx('t-meta', styles.number)} aria-hidden="true">
        Nº {project.index}
      </span>
      <span className={styles.caption} aria-hidden="true">
        <span className={cx('t-label', styles.captionTitle)}>
          <span className={styles.titleFull}>{project.title}</span>
          <span className={styles.titleShort}>{project.shortTitle ?? project.title}</span>
        </span>
        <span className={cx('t-meta', styles.captionCategory)}>{project.category}</span>
        <Icon name="arrow-up-right" size={14} className={styles.captionIcon} />
      </span>
      <span className={styles.chip} aria-hidden="true">
        <Star size={10} className={styles.chipStar} />
        <span className="t-meta">Open on Behance</span>
      </span>
    </a>
  )
}
