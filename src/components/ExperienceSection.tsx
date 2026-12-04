import type { Experience } from '../content/content'
import { PageSection } from './PageSection'

export function ExperienceSection({ experience }: { experience: Experience }) {
  return (
    <PageSection id={experience.id} title={experience.title}>
      <ul className="flex flex-col gap-4 md:gap-6">
        {experience.items.map(({ company, role, period, achievements, stack }) => (
          <li key={company} className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl leading-[1.3] font-semibold">{company}</h3>
            <p>{role}</p>
            <p className="text-sm font-medium text-muted">{period}</p>
            <ul className="flex flex-col gap-2 text-muted">
              {achievements.map((achievement) => (
                <li key={achievement} className="before:content-['•_']">
                  {achievement}
                </li>
              ))}
            </ul>
            <p className="text-sm font-medium text-muted">{stack.join(' · ')}</p>
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
