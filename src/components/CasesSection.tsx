import type { Cases } from '../content/content'
import { PageSection } from './PageSection'

export function CasesSection({ cases }: { cases: Cases }) {
  return (
    <PageSection id={cases.id} title={cases.title}>
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {cases.items.map(({ title, description, stack, codeUrl, demoUrl }) => (
          <li key={title} className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6">
            <h3 className="text-xl leading-snug font-semibold">{title}</h3>
            <p className="text-muted">{description}</p>
            <p className="text-sm font-medium text-muted">{stack.join(' · ')}</p>
            <div className="flex gap-4 text-sm font-medium text-accent">
              <a className="hover:underline" href={codeUrl} target="_blank" rel="noreferrer">
                Код ↗
              </a>
              <a className="hover:underline" href={demoUrl} target="_blank" rel="noreferrer">
                Демо ↗
              </a>
            </div>
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
