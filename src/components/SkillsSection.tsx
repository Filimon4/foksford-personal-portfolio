import type { Skills } from '../content/content'
import { PageSection } from './PageSection'

export function SkillsSection({ skills }: { skills: Skills }) {
  return (
    <PageSection id={skills.id} title={skills.title}>
      <div className="flex flex-col gap-6">
        {skills.groups.map((group) => (
          <div key={group.title} className="flex flex-col gap-3">
            <h3 className="text-sm font-medium text-muted">{group.title}</h3>
            <ul className="flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <li key={skill} className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageSection>
  )
}
