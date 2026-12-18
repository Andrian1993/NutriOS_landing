import { landingContent, sectionIds } from '../../content/landing'
import { Section } from '../layout/Section'
import { Photo } from '../ui/Photo'
import { SectionHeading } from '../ui/SectionHeading'
import './ScenariosSection.css'

/** Три ситуации обычной недели: фотография, заголовок, одна строка. */
export function ScenariosSection() {
  const { scenarios } = landingContent
  return (
    <Section id={sectionIds.scenarios} labelledBy="scenarios-title" phoneScreens={2}>
      <SectionHeading id="scenarios-title" title={scenarios.title} />
      <ul className="scenarios" role="list">
        {scenarios.items.map((item) => (
          <li key={item.id} className="scenario">
            <Photo
              id={item.photo}
              alt={item.photoAlt}
              width={item.width}
              height={item.height}
              large={item.width > 960}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="scenario__photo"
            />
            <h3 className="scenario__title">{item.title}</h3>
            <p className="scenario__desc">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
