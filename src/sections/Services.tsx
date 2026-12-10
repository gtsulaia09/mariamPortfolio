import { useState } from 'react'
import servicesAtmos from '../assets/figma/services-atmos.svg'
import { Icon } from '../components/ui/Icon'
import { Button, SectionLabel, Star } from '../components/ui/primitives'
import { cx } from '../lib/cx'
import { formatPrice, services, type Service, type ServiceId } from '../data/services'
import { useCoarsePointer } from '../lib/hooks'
import { scrollToSection } from '../lib/scroll'
import styles from './Services.module.css'

interface ServicesProps {
  /** Called when a visitor asks about a specific service (pre-fills the inquiry form). */
  onEnquire: (serviceId: ServiceId | null) => void
}

export function Services({ onEnquire }: ServicesProps) {
  const [selected, setSelected] = useState<ServiceId | null>(null)
  const touch = useCoarsePointer()

  const enquire = (id: ServiceId | null) => {
    onEnquire(id)
    scrollToSection('contact')
  }

  return (
    <section id="services" className={styles.services} aria-labelledby="services-title">
      <img className={styles.atmos} src={servicesAtmos} alt="" aria-hidden="true" />
      <div className={cx('container', styles.inner)}>
        <SectionLabel label="/07 — Services & Pricing" meta="Illustrative starting prices · USD" gap={24} />

        <header className={styles.header}>
          <h2 id="services-title" className={styles.heading}>
            Creative solutions.
            <br />
            <span className={styles.accent}>Real value.</span>
          </h2>
          <p className={styles.headerText}>
            {touch
              ? 'Tap a card to select it — every price and deliverable stays visible. Prices are illustrative starting points for this assignment.'
              : 'Four ways to work together — from a single campaign visual to a complete identity. Prices are illustrative starting points for this assignment and stay editable.'}
          </p>
        </header>

        <ul className={styles.deck}>
          {services.map((service) => (
            <li key={service.id} className={styles.slot}>
              <ServiceCard
                service={service}
                selected={selected === service.id}
                onToggle={() => setSelected((cur) => (cur === service.id ? null : service.id))}
                onEnquire={() => enquire(service.id)}
              />
            </li>
          ))}
        </ul>

        <div className={styles.note}>
          <Star size={14.4} />
          <p className={styles.noteText}>Final pricing depends on project scope, complexity, and deliverables.</p>
          <span className={styles.noteSpacer} />
          <Button variant="ghost" className={styles.noteButton} onClick={() => enquire(null)}>
            Request a custom quote
          </Button>
        </div>
      </div>
    </section>
  )
}

interface ServiceCardProps {
  service: Service
  selected: boolean
  onToggle: () => void
  onEnquire: () => void
}

function ServiceCard({ service, selected, onToggle, onEnquire }: ServiceCardProps) {
  const titleId = `service-${service.id}-title`
  return (
    <article className={styles.card} data-selected={selected} aria-labelledby={titleId}>
      {/* Full-card toggle; the CTA sits above it. */}
      <button
        type="button"
        className={styles.cardToggle}
        aria-pressed={selected}
        aria-label={`Select ${service.title}, from ${formatPrice(service.priceFrom)}`}
        onClick={onToggle}
      />

      <div className={styles.head}>
        <span className={cx('t-label', 'gold')}>Nº {service.index}</span>
        <span className={styles.tag}>
          <Star size={12} />
          <span className={cx('t-meta', styles.tagText)}>Selected</span>
        </span>
      </div>

      <div className={styles.art} aria-hidden="true">
        <span className={styles.artLayer}>
          <img className={styles.artSoft} src={service.art.soft} alt="" />
          <img className={styles.artSharp} src={service.art.sharp} alt="" />
        </span>
      </div>

      <h3 id={titleId} className={styles.title}>
        {service.title}
      </h3>

      <p className={styles.price}>
        <span className={cx('t-meta', styles.muted)}>From</span>
        <span className={styles.priceValue}>{formatPrice(service.priceFrom)}</span>
      </p>

      <p className={styles.description}>{service.description}</p>

      <span className={styles.divider} aria-hidden="true" />

      <ul className={styles.deliverables} aria-label="Deliverables">
        {service.deliverables.map((item) => (
          <li key={item}>
            <Star size={8} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <span className={styles.spacer} />

      <p className={cx('t-meta', styles.scopeNote)}>Scope and timeline are agreed after a short brief.</p>

      <div className={styles.cta}>
        <button type="button" className={styles.ctaRow} onClick={onEnquire}>
          <span className="t-button">Enquire about this</span>
          <Icon name="arrow-up-right" size={16} />
          <span className="visually-hidden"> — {service.title}</span>
        </button>
        <span className={styles.ctaUnderline} aria-hidden="true" />
      </div>
    </article>
  )
}
