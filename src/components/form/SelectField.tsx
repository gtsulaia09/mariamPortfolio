import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import type { SelectOption } from '../../services/inquiry'
import { Icon } from '../ui/Icon'
import { cx } from '../../lib/cx'
import styles from './Field.module.css'

interface SelectFieldProps {
  label: string
  requirement: string
  placeholder: string
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  name: string
}

/**
 * Custom select matching the Figma "Field — Select" component
 * (WAI-ARIA select-only combobox pattern: arrows, Home/End, Enter/Space, Escape).
 */
export function SelectField({ label, requirement, placeholder, options, value, onChange, name }: SelectFieldProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(-1)
  const rootRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const selectedIndex = options.findIndex((o) => o.value === value)
  const selected = selectedIndex >= 0 ? options[selectedIndex] : null

  const openList = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    setHighlight(index)
    setOpen(true)
  }

  const choose = (index: number) => {
    const option = options[index]
    if (option) onChange(option.value)
    setOpen(false)
    buttonRef.current?.focus()
  }

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  // Keep the highlighted option in view.
  useEffect(() => {
    if (!open || highlight < 0) return
    document.getElementById(`${id}-opt-${highlight}`)?.scrollIntoView({ block: 'nearest' })
  }, [open, highlight, id])

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = options.length - 1
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        if (!open) openList()
        else setHighlight((h) => Math.min(last, h + 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        if (!open) openList()
        else setHighlight((h) => Math.max(0, h - 1))
        break
      case 'Home':
        if (open) {
          e.preventDefault()
          setHighlight(0)
        }
        break
      case 'End':
        if (open) {
          e.preventDefault()
          setHighlight(last)
        }
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (open) choose(highlight)
        else openList()
        break
      case 'Escape':
        if (open) {
          e.preventDefault()
          e.stopPropagation()
          setOpen(false)
        }
        break
      case 'Tab':
        if (open) setOpen(false)
        break
      default:
        // Type-ahead: jump to the first option starting with the typed letter.
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const start = open ? highlight + 1 : 0
          const order = [...options.slice(start), ...options.slice(0, start)]
          const match = order.find((o) => o.label.toLowerCase().startsWith(e.key.toLowerCase()))
          if (match) {
            const idx = options.indexOf(match)
            if (open) setHighlight(idx)
            else onChange(match.value)
          }
        }
    }
  }

  return (
    <div ref={rootRef} className={cx(styles.field, open && styles.isOpen, selected && styles.isFilled)}>
      <div className={styles.labelRow}>
        <span id={`${id}-label`} className={cx('t-label', styles.label)}>
          {label}
        </span>
        <span className={cx('t-meta', styles.requirement)}>{requirement}</span>
      </div>
      <div className={styles.control}>
        <button
          ref={buttonRef}
          type="button"
          role="combobox"
          className={cx(styles.input, styles.selectButton)}
          aria-labelledby={`${id}-label ${id}-value`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open && highlight >= 0 ? `${id}-opt-${highlight}` : undefined}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={onKeyDown}
        >
          <span id={`${id}-value`} className={selected ? styles.value : styles.placeholder}>
            {selected ? selected.label : placeholder}
          </span>
          <Icon name="chevron-down" size={20} className={styles.chevron} />
        </button>
        <input type="hidden" name={name} value={value} />
        {open ? (
          <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} className={styles.listbox}>
            {options.map((option, i) => (
              <li
                key={option.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={option.value === value}
                className={cx(styles.option, i === highlight && styles.optionActive)}
                onPointerEnter={() => setHighlight(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
              >
                <span>{option.label}</span>
                {option.value === value ? <Icon name="check" size={18} className={styles.optionCheck} /> : null}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  )
}
