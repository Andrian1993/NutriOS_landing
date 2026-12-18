import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Preload основного шрифта (Geist, кириллица и латиница) для заголовка первого экрана.
 * Файлы приходят из @fontsource через CSS и получают хеш в имени, поэтому вписать их в index.html
 * вручную нельзя: при сборке находим их в бандле и добавляем <link rel="preload" as="font">.
 * font-display: swap уже задан в CSS @fontsource. В dev шрифт грузится как обычно.
 */
function preloadCriticalFonts(): Plugin {
  const critical = /geist-(cyrillic|latin)-wght-normal-[\w-]+\.woff2$/
  let base = '/'
  return {
    name: 'nutrios:preload-critical-fonts',
    apply: 'build',
    configResolved(config) {
      base = config.base
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return
        return Object.values(ctx.bundle)
          .filter((file) => file.type === 'asset' && critical.test(file.fileName))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${file.fileName}`, crossorigin: '' },
            injectTo: 'head' as const,
          }))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), preloadCriticalFonts()],
})
