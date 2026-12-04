import type { Skills } from '../content/content'
import { PageSection } from './PageSection'

export function SkillsSection({ skills }: { skills: Skills }) {
  return (
    <PageSection id={skills.id} title={skills.title}>
      <ul className="flex flex-wrap gap-3">
        {skills.items.map((skill) => (
          <li key={skill} className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium">
            {skill}
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
