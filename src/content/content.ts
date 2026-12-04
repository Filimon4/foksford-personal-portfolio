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

export interface Job {
  company: string;
  role: string;
  period: string;
  achievements: string[];
  stack: string[];
}

export interface Experience extends Section {
  /** Места работы, новые сверху */
  items: Job[];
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
  experience: Experience;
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
  experience: {
    id: "experience",
    title: "Опыт работы",
    items: [
      {
        company: "ИНСИС",
        role: "Node.js backend-разработчик",
        period: "Май 2025 — настоящее время",
        achievements: [
          "Разрабатывал и поддерживал 4+ микросервиса на NestJS и Koa в высоконагруженной инфраструктуре оператора связи.",
          "Добавил сквозной Trace ID в межсервисные запросы: скорость нахождения ошибок улучшилась на 13%.",
          "Оптимизировал индексы базы данных: время ответа снизилось на 9–15%.",
          "С нуля реализовал интеграцию чата сайта с CRM — от проектирования до релиза и поддержки.",
        ],
        stack: ["Node.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma ORM", "Redis", "RabbitMQ", "Docker", "Graylog", "Sentry"],
      },
      {
        company: "One rp",
        role: "Node.js backend-разработчик",
        period: "Ноябрь 2023 — май 2025",
        achievements: [
          "Разрабатывал игровые механики в backend-команде, обмен данными с клиентом — через WebSocket.",
          "Разработал GraphQL API на NestJS и Apollo Server.",
          "Оптимизировал базу данных: кэширование в Redis и рефакторинг SQL-запросов.",
          "Внедрил gitflow и CI/CD, что значительно ускорило релизы.",
        ],
        stack: ["Node.js", "TypeScript", "NestJS", "GraphQL", "Apollo Server", "TypeORM", "Redis", "WebSocket", "Nginx", "CI/CD"],
      },
      {
        company: "Sawtech",
        role: "Junior Node.js backend-разработчик",
        period: "Ноябрь 2022 — ноябрь 2023",
        achievements: [
          "Разрабатывал REST API на Node.js и NestJS.",
          "Работал с базой данных PostgreSQL.",
          "Тестировал backend-сервисы.",
          "Работал с системой контроля версий и CI.",
        ],
        stack: ["Node.js", "TypeScript", "JavaScript", "NestJS", "REST API", "Prisma ORM", "PostgreSQL"],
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
