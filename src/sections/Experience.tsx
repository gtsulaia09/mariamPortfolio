import { useState, type CSSProperties } from 'react'
import figmaGlyph from '../assets/figma/figma-glyph.svg'
import figmaGlyphColor from '../assets/figma/figma-glyph-color.svg'
import { SectionLabel } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { credentials, tools, type Tool } from '../data/about'
import { useCoarsePointer, useMediaQuery } from '../lib/hooks'
import styles from './Experience.module.css'

export function Experience() {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const touch = useCoarsePointer()

  return (
    <section id="experience" className={styles.experience} aria-labelledby="experience-title">
      <div className={cx('container', styles.inner)}>
        <h2 id="experience-title" className="visually-hidden">
          Experience, education and tools
        </h2>
        <SectionLabel label={isMobile ? '/04 — Experience & Tools' : '/04 — Experience, Education & Tools'} />

        <dl className={styles.credentials}>
          {credentials.map((item) => (
            <div key={item.kicker} className={styles.credential}>
              <dt className={cx('t-meta', 'gold')}>{item.kicker}</dt>
              <dd className={styles.credentialTitle}>{item.title}</dd>
              <dd className={styles.credentialDetail}>{item.detail}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.toolkit}>
          <p className={styles.toolkitLabel}>
            <span className={cx('t-meta', 'gold')}>Toolkit</span>
            <span className={cx('t-meta', styles.muted)}>
              {isMobile ? '\u00a0— tap to reveal' : touch ? 'Tap an icon to reveal' : 'Hover an icon to reveal'}
            </span>
          </p>
          <ul className={styles.tools}>
            {tools.map((tool) => (
              <li key={tool.id}>
                <SoftwareIcon tool={tool} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

const TOOL_COLORS: Record<Tool['id'], { bg: string; fg: string }> = {
  illustrator: { bg: '#330000', fg: '#ff9a00' },
  photoshop: { bg: '#001e36', fg: '#31a8ff' },
  figma: { bg: '#1e1e1e', fg: '#f2efe9' },
}

function SoftwareIcon({ tool }: { tool: Tool }) {
  const [revealed, setRevealed] = useState(false)
  const colors = TOOL_COLORS[tool.id]
  const style = { '--tool-bg': colors.bg, '--tool-fg': colors.fg } as CSSProperties

  return (
    <button
      type="button"
      className={styles.tool}
      style={style}
      data-revealed={revealed}
      aria-pressed={revealed}
      aria-label={`${tool.name}: ${tool.skill}`}
      onClick={() => setRevealed((r) => !r)}
    >
      <span className={styles.tile} aria-hidden="true">
        {tool.mark ? (
          <span className={styles.mark}>{tool.mark}</span>
        ) : (
          <span className={styles.glyph}>
            <img className={styles.glyphMono} src={figmaGlyph} alt="" />
            <img className={styles.glyphColor} src={figmaGlyphColor} alt="" />
          </span>
        )}
      </span>
      <span className={cx('t-label', styles.toolName)} aria-hidden="true">
        {tool.name}
      </span>
      <span className={cx('t-meta', styles.toolSkill)} aria-hidden="true">
        {tool.skill}
      </span>
    </button>
  )
}
