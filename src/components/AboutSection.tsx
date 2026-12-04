import type { About } from '../content/content'
import styles from './PageSection.module.css'

export function AboutSection({ about, contactsId }: { about: About; contactsId: string }) {
  return (
    <section id={about.id} className={`${styles.section} flex flex-col items-start gap-4 py-10 md:gap-6 md:py-20`}>
      <p className="text-sm font-medium text-accent">{about.title}</p>
      <h1 className="text-[2rem] leading-tight font-bold md:text-5xl md:leading-tight">{about.role}</h1>
      {about.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-muted">
          {paragraph}
        </p>
      ))}
      <a
        className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-background hover:opacity-90"
        href={`#${contactsId}`}
      >
        {about.contactLabel}
      </a>
    </section>
  )
}
