export interface Section {
  /** Якорь раздела на странице */
  id: string
  /** Название в навигации и заголовок раздела */
  title: string
}

export interface About extends Section {
  name: string
  role: string
  paragraphs: string[]
}

export interface Skills extends Section {
  items: string[]
}

export interface ContactLink {
  label: string
  url: string
}

export interface Contacts extends Section {
  email: string
  links: ContactLink[]
}

export interface Content {
  about: About
  skills: Skills
  contacts: Contacts
}

export const content: Content = {
  about: {
    id: 'about',
    title: 'Обо мне',
    name: 'Имя Фамилия',
    role: 'Node.js fullstack-разработчик',
    paragraphs: [
      'Начинающий разработчик. Делаю веб-приложения целиком: интерфейс, серверную часть и базу данных.',
      'Здесь собраны мои навыки, работы и способы со мной связаться.',
    ],
  },
  skills: {
    id: 'skills',
    title: 'Навыки',
    items: ['JavaScript', 'TypeScript', 'Node.js', 'Express', 'React', 'PostgreSQL', 'Git', 'Docker'],
  },
  contacts: {
    id: 'contacts',
    title: 'Контакты',
    email: 'email@example.com',
    links: [
      { label: 'GitHub', url: 'https://github.com/username' },
      { label: 'Telegram', url: 'https://t.me/username' },
    ],
  },
}
