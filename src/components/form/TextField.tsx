import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Icon } from '../ui/Icon'
import { cx } from '../../lib/cx'
import styles from './Field.module.css'

interface CommonProps {
  label: string
  requirement: string
  error?: string
  className?: string
}

type InputProps = CommonProps & { multiline?: false } & Omit<InputHTMLAttributes<HTMLInputElement>, 'className'>
type AreaProps = CommonProps & { multiline: true } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'>

/** Text input / textarea matching the Figma "Field" component and its Focus / Filled / Error states. */
export const TextField = forwardRef<HTMLInputElement & HTMLTextAreaElement, InputProps | AreaProps>(function TextField(
  props,
  ref,
) {
  const { label, requirement, error, className, multiline, ...rest } = props
  const id = useId()
  const errorId = `${id}-error`
  const filled = typeof rest.value === 'string' && rest.value.length > 0
  const shared = {
    id,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={cx(styles.field, error && styles.isError, filled && styles.isFilled, className)}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={cx('t-label', styles.label)}>
          {label}
        </label>
        <span className={cx('t-meta', styles.requirement)}>{requirement}</span>
      </div>
      <div className={styles.control}>
        {multiline ? (
          <textarea
            ref={ref}
            className={cx(styles.input, styles.textarea)}
            {...shared}
            {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input ref={ref} className={styles.input} {...shared} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
        )}
        {error ? <Icon name="alert" size={18} className={styles.alert} /> : null}
      </div>
      {error ? (
        <p id={errorId} className={cx('t-meta', styles.helper)}>
          {error}
        </p>
      ) : null}
    </div>
  )
})
