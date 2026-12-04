import type { Contacts } from '../content/content'
import { ExternalLink } from './ExternalLink'
import { PageSection } from './PageSection'

export function ContactsSection({ contacts }: { contacts: Contacts }) {
  return (
    <PageSection id={contacts.id} title={contacts.title}>
      <ul className="flex flex-col items-start gap-4 text-accent md:gap-6">
        <li>
          <a className="hover:underline" href={`mailto:${contacts.email}`}>
            {contacts.email}
          </a>
        </li>
        {contacts.links.map(({ label, url }) => (
          <li key={label}>
            <ExternalLink url={url} label={label} />
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
