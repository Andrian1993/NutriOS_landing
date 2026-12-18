import { useId, useRef, useState, type FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { landingContent, legal } from '../../content/landing'
import { track } from '../../services/analytics'
import {
  isValidEmail,
  isWaitlistConfigured,
  joinWaitlist,
  WaitlistNotConfiguredError,
} from '../../services/waitlist'
import { Button } from '../ui/Button'
import { Icon, type IconName } from '../ui/Icon'
import './WaitlistForm.css'

/** Явная модель состояний формы (SPEC §4.3). */
export type WaitlistStatus = 'idle' | 'invalid' | 'submitting' | 'success' | 'error' | 'unavailable'

type InvalidReason = 'empty' | 'invalid'

const statusIcon: Partial<Record<WaitlistStatus, IconName>> = {
  success: 'checkCircle',
  error: 'alert',
  unavailable: 'info',
}

export function WaitlistForm() {
  const copy = landingContent.waitlistForm
  const uid = useId()
  const inputId = `${uid}-email`
  const errorId = `${uid}-error`
  const hintId = `${uid}-hint`

  const inputRef = useRef<HTMLInputElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<WaitlistStatus>('idle')
  const [invalidReason, setInvalidReason] = useState<InvalidReason>('empty')

  const isSubmitting = status === 'submitting'
  const isInvalid = status === 'invalid'

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isSubmitting) return

    const value = email.trim()
    if (!value || !isValidEmail(value)) {
      setInvalidReason(value ? 'invalid' : 'empty')
      setStatus('invalid')
      inputRef.current?.focus()
      return
    }

    track('waitlist_form_submit')

    // Без настроенной интеграции ничего не отправляем и не имитируем успех.
    if (!isWaitlistConfigured) {
      setStatus('unavailable')
      return
    }

    setStatus('submitting')
    try {
      const result = await joinWaitlist({ email: value })
      if (!result.success) throw new Error('Waitlist request was not confirmed')
      // Кнопка исчезает вместе с полем, поэтому переносим фокус на сообщение об успехе.
      flushSync(() => {
        setStatus('success')
        setEmail('')
      })
      statusRef.current?.focus()
      track('waitlist_form_success')
    } catch (error) {
      if (error instanceof WaitlistNotConfiguredError) {
        setStatus('unavailable')
        return
      }
      // Email сохраняется в поле для повторной попытки; в логи и аналитику не попадает.
      setStatus('error')
      track('waitlist_form_error')
    }
  }

  const isSuccess = status === 'success'
  const statusMessage =
    status === 'submitting' || status === 'error' || status === 'unavailable' || isSuccess
      ? copy.status[status]
      : ''
  const icon = statusIcon[status]

  return (
    <form className="waitlist" noValidate onSubmit={handleSubmit} aria-busy={isSubmitting}>
      {!isWaitlistConfigured && !isSuccess && (
        <p className="waitlist__badge">
          <span className="waitlist__badge-dot" aria-hidden="true" />
          {copy.notOpenBadge}
        </p>
      )}

      {!isSuccess && (
        <>
      <label htmlFor={inputId} className="waitlist__label">
        {copy.label}
      </label>
      <div className="waitlist__row">
        <input
          ref={inputRef}
          id={inputId}
          className="waitlist__input"
          type="email"
          name="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder={copy.placeholder}
          required
          value={email}
          readOnly={isSubmitting}
          aria-invalid={isInvalid || undefined}
          aria-describedby={[isInvalid ? errorId : null, hintId].filter(Boolean).join(' ')}
          onChange={(e) => {
            setEmail(e.target.value)
            if (status === 'invalid' || status === 'unavailable' || status === 'error') setStatus('idle')
          }}
        />
        {/* Ошибка — сразу под полем, до кнопки */}
        {isInvalid && (
          <p id={errorId} className="waitlist__error">
            <Icon name="alert" size={16} />
            {copy.errors[invalidReason]}
          </p>
        )}
        <Button type="submit" size="lg" className="waitlist__submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <span className="spinner" aria-hidden="true" />
              {copy.buttonSubmitting}
            </>
          ) : status === 'error' ? (
            copy.retry
          ) : (
            copy.button
          )}
        </Button>
      </div>

        </>
      )}

      {/* Живой регион всегда в DOM, чтобы скринридеры объявляли изменения */}
      <div
        ref={statusRef}
        tabIndex={-1}
        className={`waitlist__status${statusMessage ? ` waitlist__status--${status}` : ''}`}
        role="status"
        aria-live="polite"
      >
        {statusMessage && (
          <>
            {icon && <Icon name={icon} size={18} />}
            <span>{statusMessage}</span>
          </>
        )}
      </div>

      {!isSuccess && (
      <p id={hintId} className="waitlist__hint">
        {copy.consent}{' '}
        {legal.privacyPolicyUrl ? (
          <a href={legal.privacyPolicyUrl}>{copy.privacyLink}</a>
        ) : (
          <span>{copy.privacyPending}</span>
        )}
      </p>
      )}
    </form>
  )
}
