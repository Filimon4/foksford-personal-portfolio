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

export interface Content {
  about: About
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
}
