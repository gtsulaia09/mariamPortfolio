import contactAtmos1 from '../assets/figma/contact-atmos-1.svg'
import contactAtmos2 from '../assets/figma/contact-atmos-2.svg'
import { InquiryForm, type InquiryPreset } from '../components/form/InquiryForm'
import { Icon } from '../components/ui/Icon'
import { SectionLabel, TextLink } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { profile, profileLinks } from '../data/site'
import { scrollToSection } from '../lib/scroll'
import styles from './Contact.module.css'

export function Contact({ preset }: { preset: InquiryPreset | null }) {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <img className={cx(styles.atmos, styles.atmos1)} src={contactAtmos1} alt="" aria-hidden="true" />
      <img className={cx(styles.atmos, styles.atmos2)} src={contactAtmos2} alt="" aria-hidden="true" />

      <div className={cx('container', styles.inner)}>
        <SectionLabel label="/08 — Contact" meta="Let’s work together" gap={24} />

        <h2 id="contact-title" className={styles.headline}>
          Let’s create something <span className={styles.accent}>worth remembering.</span>
        </h2>

        <div className={styles.columns}>
          <div className={styles.details}>
            <p className={styles.lead}>Let’s create something distinctive, meaningful, and built around your goals.</p>

            <button type="button" className={styles.bigCta} onClick={() => scrollToSection('inquiry')}>
              <span className={styles.bigCtaRow}>
                <span className={styles.bigCtaText}>Let’s get in touch</span>
                <span className={styles.seal} aria-hidden="true">
                  <Icon name="arrow-up-right" size={28} />
                </span>
              </span>
              <span className={styles.bigCtaUnderline} aria-hidden="true" />
            </button>

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt className={cx('t-meta', styles.muted)}>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className={styles.fact}>
                <dt className={cx('t-meta', styles.muted)}>Availability</dt>
                <dd>{profile.availability}</dd>
              </div>
              <div className={styles.fact}>
                <dt className={cx('t-meta', styles.muted)}>Profiles</dt>
                <dd className={styles.profiles}>
                  <TextLink href={profileLinks.behance}>Behance</TextLink>
                  <TextLink href={profileLinks.linkedin}>LinkedIn</TextLink>
                </dd>
              </div>
            </dl>

            <div className={styles.factsMobile}>
              <p className={cx('t-meta', styles.muted)}>{profile.location} · Open to freelance &amp; full-time</p>
              <div className={styles.profiles}>
                <TextLink href={profileLinks.behance}>Behance</TextLink>
                <TextLink href={profileLinks.linkedin}>LinkedIn</TextLink>
              </div>
            </div>
          </div>

          <span className={styles.spacer} aria-hidden="true" />

          <div className={styles.formColumn}>
            <InquiryForm preset={preset} />
          </div>
        </div>
      </div>
    </section>
  )
}
