import { AboutSection } from './components/AboutSection'
import { CasesSection } from './components/CasesSection'
import { ContactsSection } from './components/ContactsSection'
import { Navigation } from './components/Navigation'
import { SkillsSection } from './components/SkillsSection'
import { content } from './content/content'

const sections = [content.about, content.skills, content.cases, content.contacts]

export function App() {
  return (
    <>
      <Navigation name={content.about.name} sections={sections} />
      <main className="mx-auto max-w-page px-5">
        <AboutSection about={content.about} contactsId={content.contacts.id} />
        <SkillsSection skills={content.skills} />
        <CasesSection cases={content.cases} />
        <ContactsSection contacts={content.contacts} />
      </main>
    </>
  )
}
