import { useEffect, useState } from 'react'
import portrait from '../../assets/figma/portrait.png'
import badgeRing from '../../assets/figma/badge-ring.svg'
import { profile } from '../../data/site'
import { prefersReducedMotion } from '../../lib/scroll'
import { Monogram } from '../ui/primitives'
import { cx } from '../../lib/cx'
import styles from './IdBadge.module.css'

type BadgeState = 'default' | 'hover' | 'active'

/** Bar widths of the decorative barcode, left to right (Figma "Barcode"). */
const BARCODE = [1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 1]

const LANYARD_TEXT = 'Mariam Sikmashvili ✦ Graphic Designer & Brand Creative ✦ Archive 2026 ✦ Mariam Sikmashvili ✦'

/**
 * The hanging ID badge from the hero. It drops in once on load
 * (Intro 1 → 4 → Default), tilts on hover and lifts when pressed;
 * pressing again lets it settle back to Default.
 */
export function IdBadge({ className }: { className?: string }) {
  const [introDone, setIntroDone] = useState(() => prefersReducedMotion())
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  // Safety net in case `animationend` never fires (e.g. tab hidden during load).
  useEffect(() => {
    if (introDone) return
    const t = window.setTimeout(() => setIntroDone(true), 2200)
    return () => window.clearTimeout(t)
  }, [introDone])

  const state: BadgeState = pressed ? 'active' : hovered ? 'hover' : 'default'

  return (
    <div className={cx(styles.frame, className)}>
      <div className={styles.scaler}>
      <button
        type="button"
        className={cx(styles.badge, !introDone && styles.intro)}
        data-state={state}
        aria-pressed={pressed}
        aria-label={`${profile.name}, ${profile.role} — ID badge. Press to lift it.`}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setIntroDone(true)
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setHovered(true)
        }}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setPressed((p) => !p)}
      >
        <span className={styles.lanyard} aria-hidden="true">
          <span className={styles.stitch} style={{ left: 3 }} />
          <span className={styles.stitch} style={{ left: 30 }} />
          <span className={styles.lanyardText}>{LANYARD_TEXT}</span>
        </span>
        <span className={styles.clip} aria-hidden="true" />
        <img className={styles.ring} src={badgeRing} alt="" width={22} height={22} aria-hidden="true" />

        <span className={styles.holder}>
          <span className={styles.slot} aria-hidden="true" />
          <span className={styles.card}>
            <span className={styles.cardRow}>
              <span className={cx('t-meta', styles.gold)}>Creative ID</span>
              <span className={cx('t-meta', styles.muted)}>{profile.archiveNumber}</span>
            </span>

            <span className={styles.portrait}>
              <img src={portrait} alt="" width={769} height={1024} />
              <span className={styles.shade} aria-hidden="true" />
              <span className={styles.caption}>
                Archive {profile.archiveNumber} · {profile.year}
              </span>
            </span>

            <span className={styles.name}>
              {profile.firstName}
              <br />
              {profile.lastName}
            </span>
            <span className={styles.role}>{profile.role}</span>

            <span className={styles.cardFooter}>
              <span className={styles.barcode} aria-hidden="true">
                {BARCODE.map((w, i) => (
                  <span key={i} style={{ width: w }} />
                ))}
              </span>
              <span className={cx('t-meta', styles.muted)}>{profile.locationShort}</span>
              <Monogram size={51.33} />
            </span>
          </span>
        </span>
      </button>
      </div>
    </div>
  )
}
