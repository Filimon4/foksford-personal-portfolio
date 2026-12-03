import type { Section } from '../content/content'
import styles from './Navigation.module.css'

export function Navigation({ sections }: { sections: Section[] }) {
  return (
    <header className={styles.header}>
      <nav className="mx-auto max-w-3xl px-4 py-4">
        <ul className="flex flex-wrap gap-6">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a className={styles.link} href={`#${id}`}>
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
