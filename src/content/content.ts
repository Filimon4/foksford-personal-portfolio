export interface Section {
  /** Якорь раздела на странице */
  id: string;
  /** Название в навигации и заголовок раздела */
  title: string;
}

export interface About extends Section {
  name: string;
  role: string;
  paragraphs: string[];
  /** Подпись кнопки, ведущей к контактам */
  contactLabel: string;
}

export interface Skills extends Section {
  items: string[];
}

export interface Case {
  title: string;
  description: string;
  stack: string[];
  codeUrl: string;
  demoUrl: string;
}

export interface Cases extends Section {
  items: Case[];
}

export interface ContactLink {
  label: string;
  url: string;
}

export interface Contacts extends Section {
  email: string;
  links: ContactLink[];
}

export interface Content {
  about: About;
  skills: Skills;
  cases: Cases;
  contacts: Contacts;
}

export const content: Content = {
  about: {
    id: "about",
    title: "Обо мне",
    name: "Рыков Ефим",
    role: "Node.js fullstack-разработчик",
    paragraphs: [
      "Начинающий разработчик. Делаю веб-приложения целиком: интерфейс, серверную часть и базу данных.",
      "Здесь собраны мои навыки, работы и способы со мной связаться.",
    ],
    contactLabel: "Связаться",
  },
  skills: {
    id: "skills",
    title: "Навыки",
    items: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express",
      "React",
      "PostgreSQL",
      "Git",
      "Docker",
    ],
  },
  cases: {
    id: "cases",
    title: "Проекты",
    items: [
      {
        title: "Пример проекта 1",
        description: "Краткое описание: что сделано и какую задачу решает.",
        stack: ["Node.js", "React", "PostgreSQL"],
        codeUrl: "https://github.com/username/example-1",
        demoUrl: "https://example.com/demo-1",
      },
      {
        title: "Пример проекта 2",
        description: "Краткое описание: что сделано и какую задачу решает.",
        stack: ["Node.js", "React", "PostgreSQL"],
        codeUrl: "https://github.com/username/example-2",
        demoUrl: "https://example.com/demo-2",
      },
      {
        title: "Пример проекта 3",
        description: "Краткое описание: что сделано и какую задачу решает.",
        stack: ["Node.js", "React", "PostgreSQL"],
        codeUrl: "https://github.com/username/example-3",
        demoUrl: "https://example.com/demo-3",
      },
    ],
  },
  contacts: {
    id: "contacts",
    title: "Контакты",
    email: "email@example.com",
    links: [
      { label: "GitHub", url: "https://github.com/username" },
      { label: "Telegram", url: "https://t.me/username" },
    ],
  },
};
