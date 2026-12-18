import { landingContent, sectionIds } from '../../content/landing'
import { Section } from '../layout/Section'
import { Photo } from '../ui/Photo'
import { SectionHeading } from '../ui/SectionHeading'
import './ProblemSection.css'

/**
 * Утверждение вместо сетки карточек. Момент word-highlight (public/assets/moments):
 * слова переходят из полутона в цвет текста по мере прокрутки; без JS и при reduced-motion текст сразу целиком.
 */
export function ProblemSection() {
  const { problem } = landingContent
  return (
    <Section
      id={sectionIds.problem}
      labelledBy="problem-title"
      tone="surface"
      moment="word-highlight"
      containerClassName="split"
    >
      <div className="split__text">
        <SectionHeading id="problem-title" title={problem.title} />
        <p className="mo-wh__text problem__statement">
          {problem.statement.before} <strong>{problem.statement.strong}</strong>
        </p>
      </div>
      <div className="split__media">
        <Photo
          id="m61663250"
          source="library-057"
          alt={problem.photoAlt}
          width={960}
          height={640}
          sizes="(min-width: 1024px) 900px, 100vw"
          className="problem__photo"
        />
      </div>
    </Section>
  )
}
