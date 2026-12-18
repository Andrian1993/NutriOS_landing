import { useEffect } from 'react'

/*
 * Подключает рантайм из скилла design-taste-frontend, который лежит в public/assets как обычные файлы:
 *  - motion/motion.js   — появление hero (data-enter), подъём кнопок и карточек, нажатие;
 *  - moments/moments.js — моменты прокрутки (data-moment: word-highlight, pinned-chapters);
 *  - diagrams/diagram.js — диаграмма с импульсами (data-diagram).
 * Модули выполняются после первого рендера React, чтобы найти уже готовую разметку.
 * motion.js и moments.js скачиваются заранее — см. <link rel="modulepreload"> в index.html.
 * diagram.js (~90 КБ) нужен только в третьей секции, поэтому грузится, когда диаграмма подходит
 * к экрану или браузер простаивает — что наступит раньше; с анимацией hero он не конкурирует.
 * Всё — прогрессивное улучшение: без них страница целиком видна и работает.
 */
const base = `${import.meta.env.BASE_URL}assets/`

/** Запас до вьюпорта, с которым начинаем грузить диаграмму */
const DIAGRAM_ROOT_MARGIN = '800px 0px'
/** Сколько ждать простоя браузера, прежде чем загрузить диаграмму в любом случае */
const DIAGRAM_IDLE_TIMEOUT_MS = 3000

let started = false

function load(path: string): Promise<unknown> {
  return import(/* @vite-ignore */ `${base}${path}`)
}

function mountDiagrams() {
  load('diagrams/diagram.js')
    .then((mod) => (mod as { default: { auto: (root: Document) => unknown } }).default.auto(document))
    .catch((error: unknown) => console.warn('diagram.js не загрузился', error))
}

/** Вызывает mountDiagrams один раз: при приближении первой диаграммы к экрану или в простое. */
function scheduleDiagrams() {
  const targets = document.querySelectorAll('[data-diagram]')
  if (targets.length === 0) return

  let done = false
  let observer: IntersectionObserver | undefined
  let idleId: number | undefined
  let timeoutId: number | undefined

  const run = () => {
    if (done) return
    done = true
    observer?.disconnect()
    if (idleId !== undefined) window.cancelIdleCallback(idleId)
    if (timeoutId !== undefined) window.clearTimeout(timeoutId)
    mountDiagrams()
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) run()
    }, { rootMargin: DIAGRAM_ROOT_MARGIN })
    targets.forEach((target) => observer?.observe(target))
  }

  if (typeof window.requestIdleCallback === 'function') {
    idleId = window.requestIdleCallback(run, { timeout: DIAGRAM_IDLE_TIMEOUT_MS })
  } else {
    // Safari без requestIdleCallback: даём hero спокойно появиться
    timeoutId = window.setTimeout(run, DIAGRAM_IDLE_TIMEOUT_MS)
  }
}

export function useKitRuntime() {
  useEffect(() => {
    // StrictMode в dev вызывает эффект дважды — модули монтируются один раз
    if (started) return
    started = true

    load('motion/motion.js').catch((error: unknown) => console.warn('motion.js не загрузился', error))
    load('moments/moments.js').catch((error: unknown) => console.warn('moments.js не загрузился', error))
    scheduleDiagrams()
  }, [])
}
