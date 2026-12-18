# NutriOS — лендинг

Лендинг листа ожидания для NutriOS (персональная ОС для питания). Спецификация: [SPEC.md](SPEC.md). Язык интерфейса — русский.

**Стек:** Vite 8 · React 19 · TypeScript 7 · oxlint · обычный CSS с токенами (без UI-фреймворков).

```bash
npm install
npm run dev       # локальная разработка
npm run build     # проверка типов + production-сборка в dist/
npm run preview   # просмотр сборки
npm run lint      # oxlint
```

## Лист ожидания

Форма отправляет `POST` с JSON `{ "email": string }` на адрес из `VITE_WAITLIST_ENDPOINT` (см. `.env.example`) и показывает успех только при ответе 2xx.

Если переменная не задана, форма проверяет email, но **ничего не отправляет** и показывает «Запись в лист ожидания ещё не открыта». Код интеграции — `src/services/waitlist.ts`.

## Аналитика

Подключена [Vercel Web Analytics](https://vercel.com/docs/analytics) (`@vercel/analytics`, без cookies): компонент `<Analytics />` в `App.tsx` собирает просмотры страниц. Чтобы данные пошли, включите Analytics в дашборде проекта на Vercel и задеплойте. `src/services/analytics.ts` отправляет DOM-событие `nutrios:analytics` на `window` и дублирует его в Vercel как custom event (custom events видны только на Pro/Enterprise). События: `hero_cta_click`, `nav_link_click`, `feature_section_view`, `app_preview_view`, `waitlist_form_submit`, `waitlist_form_success`, `waitlist_form_error`. Email и другие персональные данные в события не попадают.

## Что нужно до релиза

- Адреса Политики конфиденциальности и Условий использования: `legal` в `src/content/landing.ts`. Пока там `null`, пункты показаны с пометкой «скоро» и не являются ссылками.
- Контактная ссылка (`legal.contactUrl`). Пока адреса нет, пункт скрыт.
- Эндпоинт листа ожидания (`VITE_WAITLIST_ENDPOINT`).

## Структура

```
src/
├── app/            App.tsx, main.tsx
├── content/        landing.ts (все тексты), dashboardMock.ts (вымышленные данные макета)
├── components/
│   ├── layout/     Container, Section, Navbar, MobileMenu, Footer
│   ├── ui/         Button, Icon, Logo, Photo, SectionHeading
│   ├── landing/    9 секций страницы (FinalCtaSection рендерится внутри Footer)
│   ├── app-preview/ HeroWindow, DashboardPreview, FeatureFragments, StepScreens, PreviewSidebar, …
│   └── forms/      WaitlistForm
├── hooks/          useTrackView, useKitRuntime
├── lib/            scroll.ts
├── services/       waitlist.ts, analytics.ts
└── styles/         tokens.css, global.css, components.css, utilities.css

public/assets/      рантайм дизайн-кита (motion, moments, diagrams), иконки и фото-заглушки
```
