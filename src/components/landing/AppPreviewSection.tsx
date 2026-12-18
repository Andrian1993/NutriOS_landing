import { landingContent, sectionIds } from '../../content/landing'
import { DashboardPreview } from '../app-preview/DashboardPreview'
import { Section } from '../layout/Section'
import { SectionHeading } from '../ui/SectionHeading'
import './AppPreviewSection.css'

/** Тёмная полоса страницы: заголовок на колонках 1–5, окно приложения на 6–12. */
export function AppPreviewSection() {
  const { appPreview } = landingContent
  return (
    <Section
      id={sectionIds.appPreview}
      labelledBy="app-preview-title"
      tone="forest"
      viewEvent="app_preview_view"
      phoneScreens={2}
      containerClassName="split"
    >
      <div className="split__text">
        <SectionHeading
          id="app-preview-title"
          title={appPreview.title}
          description={appPreview.description}
          tone="light"
        />
        <p className="app-preview__disclaimer">
          <span className="concept-badge">{appPreview.label}</span>
          {appPreview.disclaimer}
        </p>
      </div>
      <div className="split__media">
        <DashboardPreview />
      </div>
    </Section>
  )
}
