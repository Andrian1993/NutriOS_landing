import { landingContent, sectionIds } from '../../content/landing'
import { Section } from '../layout/Section'
import { Icon } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'
import './PhilosophySection.css'

/**
 * Схема «входные данные → NutriOS → план» — диаграмма из скилла (public/assets/diagrams, раскладка fanin):
 * четыре источника сходятся в ядре, по линиям бегут импульсы. Без JS остаётся список подписей.
 */
const { philosophy } = landingContent
const { diagram } = philosophy

// Спецификация статична — сериализуем один раз при загрузке модуля, а не на каждый рендер.
const diagramSpec = JSON.stringify({
  layout: 'fanin',
  alt: diagram.alt,
  sources: diagram.inputs.map(({ icon, label, sub }) => ({ icon, label, sub })),
  target: { label: diagram.core, icon: 'ui:leaf' },
  then: { label: diagram.output.label, icon: 'ui:calendar-days', meta: diagram.output.meta },
  size: 'section',
  motion: { cycle: 3.2 },
})

export function PhilosophySection() {
  return (
    <Section id={sectionIds.product} labelledBy="philosophy-title">
      <SectionHeading id="philosophy-title" title={philosophy.title} description={philosophy.description} />

      <div className="panel ctx-panel">
        <div className="dg" data-diagram={diagramSpec} role="img" aria-label={diagram.alt} />
      </div>

      <p className="ctx-note">
        <Icon name="shield" size={20} />
        {philosophy.note}
      </p>
    </Section>
  )
}
