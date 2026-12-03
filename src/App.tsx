import { AboutSection } from './components/AboutSection'
import { Navigation } from './components/Navigation'
import { content } from './content/content'

const sections = [content.about]

export function App() {
  return (
    <>
      <Navigation sections={sections} />
      <main className="mx-auto max-w-3xl px-4">
        <AboutSection about={content.about} />
      </main>
    </>
  )
}
