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

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Skills extends Section {
  groups: SkillGroup[];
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
    role: "Middle+ Node.js backend-разработчик",
    paragraphs: [
      "Больше четырёх лет разрабатываю серверную часть на Node.js, TypeScript и NestJS. Сейчас работаю с микросервисами интернет-провайдера: интеграции, базы данных, логирование и диагностика.",
      "Москва. Удалённо или гибрид.",
      "Английский — B2",
    ],
    contactLabel: "Связаться",
  },
  skills: {
    id: "skills",
    title: "Навыки",
    groups: [
      {
        title: "Языки и фреймворки",
        items: ["TypeScript", "JavaScript", "Node.js", "NestJS", "Express", "GraphQL"],
      },
      {
        title: "Данные",
        items: ["PostgreSQL", "Redis", "RabbitMQ", "Prisma"],
      },
      {
        title: "Инфраструктура",
        items: ["Docker", "CI/CD", "Linux", "Nginx", "Git"],
      },
    ],
  },
  cases: {
    id: "cases",
    title: "Проекты",
    items: [
      {
        title: "Сайт-портфолио",
        description: "Этот сайт: макет в Figma, вёрстка и публикация на GitHub Pages.",
        stack: ["React", "TypeScript", "Vite", "Tailwind"],
        codeUrl: "https://github.com/Filimon4/foksford-personal-portfolio",
        demoUrl: "https://filimon4.github.io/foksford-personal-portfolio/",
      },
    ],
  },
  contacts: {
    id: "contacts",
    title: "Контакты",
    email: "f.rykov@bk.ru",
    links: [
      { label: "GitHub", url: "https://github.com/Filimon4" },
      { label: "Telegram", url: "https://t.me/FILIMONN" },
    ],
  },
};
