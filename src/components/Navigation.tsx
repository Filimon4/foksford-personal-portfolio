import type { Section } from '../content/content'
import styles from './Navigation.module.css'
import { useActiveSection } from './useActiveSection'

export function Navigation({ name, sections }: { name: string; sections: Section[] }) {
  const activeId = useActiveSection(sections.map(({ id }) => id))

  return (
    <header className={styles.header}>
      <nav className="mx-auto flex max-w-page flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between md:py-5">
        <p className="text-xl leading-[1.3] font-semibold">{name}</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium md:gap-8">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a className={styles.link} href={`#${id}`} aria-current={id === activeId ? 'location' : undefined}>
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
