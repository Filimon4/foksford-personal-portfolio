import type { ReactNode } from 'react'
import type { Section } from '../content/content'
import styles from './PageSection.module.css'

export function PageSection({ id, title, children }: Section & { children: ReactNode }) {
  return (
    <section id={id} className={`${styles.section} flex flex-col gap-4 py-10 md:gap-6 md:py-20`}>
      <h2 className="text-2xl leading-tight font-semibold md:text-[2rem]">{title}</h2>
      {children}
    </section>
  )
}
