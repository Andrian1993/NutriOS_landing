/**
 * Граница интеграции листа ожидания.
 *
 * Эндпоинт задаётся через переменную окружения VITE_WAITLIST_ENDPOINT (см. .env.example).
 * Ожидается, что он принимает POST с JSON `{ "email": string }` и отвечает 2xx при успехе.
 * Если переменная не задана, форма показывает состояние «запись ещё не открыта»
 * и НИЧЕГО не отправляет. Успех никогда не имитируется.
 *
 * Email не логируется и не передаётся в аналитику.
 */

export interface WaitlistPayload {
  email: string
}

export interface WaitlistResult {
  success: boolean
}

export class WaitlistNotConfiguredError extends Error {
  constructor() {
    super('Waitlist integration is not configured.')
    this.name = 'WaitlistNotConfiguredError'
  }
}

const endpoint = (import.meta.env.VITE_WAITLIST_ENDPOINT ?? '').trim()

export const isWaitlistConfigured = endpoint.length > 0

const REQUEST_TIMEOUT_MS = 15_000

export async function joinWaitlist(payload: WaitlistPayload): Promise<WaitlistResult> {
  if (!isWaitlistConfigured) {
    throw new WaitlistNotConfiguredError()
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email: payload.email }),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  if (!response.ok) {
    // Сообщение без персональных данных.
    throw new Error(`Waitlist request failed with status ${response.status}`)
  }

  return { success: true }
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(value: string): boolean {
  return value.length <= 254 && EMAIL_PATTERN.test(value)
}
