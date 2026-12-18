import { landingContent, sectionIds } from '../../content/landing'
import { Section } from '../layout/Section'
import { Icon } from '../ui/Icon'
import { Photo } from '../ui/Photo'
import { SectionHeading } from '../ui/SectionHeading'
import './SafetySection.css'

/** Границы продукта: слева заголовок, пункты и фото; справа три оговорки строками. */
export function SafetySection() {
  const { safety } = landingContent
  const notes = [
    { id: 'disclaimer', title: safety.disclaimerTitle, text: safety.disclaimer },
    { id: 'professional', title: safety.professionalTitle, text: safety.professional },
    { id: 'privacy', title: safety.privacyTitle, text: safety.privacy },
  ]
  return (
    <Section id={sectionIds.safety} labelledBy="safety-title" tone="surface" phoneScreens={2} containerClassName="split">
      <div className="split__text safety__intro">
        <SectionHeading id="safety-title" title={safety.title} />
        <ul className="safety__points" role="list">
          {safety.points.map((point) => (
            <li key={point.id}>
              <span className="safety__check">
                <Icon name="check" size={14} />
              </span>
              {point.title}
            </li>
          ))}
        </ul>
        <Photo
          id="m61757972"
          source="library-057"
          alt={safety.photoAlt}
          width={1280}
          height={853}
          large
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="safety__photo"
        />
      </div>

      <div className="split__media safety__notes">
        {notes.map((note) => (
          <article key={note.id} className="safety-note">
            <h3 className="safety-note__title">{note.title}</h3>
            <p>{note.text}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
