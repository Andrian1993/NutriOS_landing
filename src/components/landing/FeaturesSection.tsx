import { landingContent, sectionIds } from '../../content/landing'
import { FeatureFragment } from '../app-preview/FeatureFragments'
import { Section } from '../layout/Section'
import { SectionHeading } from '../ui/SectionHeading'
import './FeaturesSection.css'

/** Шесть модулей раскладкой блоками: в каждой карточке — фрагмент будущего интерфейса. */
export function FeaturesSection() {
  const { features } = landingContent
  return (
    <Section
      id={sectionIds.features}
      labelledBy="features-title"
      tone="surface"
      viewEvent="feature_section_view"
      phoneScreens={2}
    >
      <SectionHeading id="features-title" title={features.title} description={features.note} />
      <ul className="bento" role="list">
        {features.items.map((item) => (
            <li key={item.id} className={`bento__item bento__item--${item.id}`}>
              <div className="bento__text">
                <h3 className="bento__title">{item.title}</h3>
                <p className="bento__desc">{item.description}</p>
              </div>
              <div className="bento__visual" aria-hidden="true" data-ui="fragment">
                <FeatureFragment id={item.id} />
              </div>
            </li>
        ))}
      </ul>
    </Section>
  )
}
