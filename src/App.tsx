import { AboutSection } from './components/AboutSection'
import { ContactsSection } from './components/ContactsSection'
import { Navigation } from './components/Navigation'
import { SkillsSection } from './components/SkillsSection'
import { content } from './content/content'

const sections = [content.about, content.skills, content.contacts]

export function App() {
  return (
    <>
      <Navigation sections={sections} />
      <main className="mx-auto max-w-3xl px-4">
        <AboutSection about={content.about} />
        <SkillsSection skills={content.skills} />
        <ContactsSection contacts={content.contacts} />
      </main>
    </>
  )
}
