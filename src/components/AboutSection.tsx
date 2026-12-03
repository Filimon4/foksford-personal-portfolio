import type { About } from '../content/content'
import styles from './AboutSection.module.css'

export function AboutSection({ about }: { about: About }) {
  return (
    <section id={about.id} className={`${styles.section} py-16`}>
      <h2 className="text-sm text-muted uppercase">{about.title}</h2>
      <h1 className="mt-4 text-4xl font-bold">{about.name}</h1>
      <p className="mt-2 text-xl text-accent">{about.role}</p>
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="mt-4">
          {paragraph}
        </p>
      ))}
    </section>
  )
}
