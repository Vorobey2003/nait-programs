export type CategoryId = 'dev' | 'data' | 'design' | 'business' | 'security';

export interface Category {
  id: CategoryId;
  title: string;
  accent: string;
}

export type ProgramFormat = 'Очно' | 'Онлайн' | 'Смешанный';
export type ProgramLevel = 'Начальный' | 'Средний' | 'Продвинутый';

export interface Program {
  id: string;
  title: string;
  category: CategoryId;
  description: string;
  format: ProgramFormat;
  duration: string;
  level: ProgramLevel;
  image: string;
  popular: boolean;
}

export const categories: Category[] = [
  { id: 'dev', title: 'Разработка', accent: '#3445DB' },
  { id: 'data', title: 'Данные и ИИ', accent: '#D9F478' },
  { id: 'design', title: 'Дизайн', accent: '#CED6FF' },
  { id: 'business', title: 'Бизнес и управление', accent: '#3445DB' },
  { id: 'security', title: 'Кибербезопасность', accent: '#CED6FF' },
];

export const categoryById: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

export const programs: Program[] = [
  {
    id: 'dev-systems',
    title: 'Разработка и цифровые системы',
    category: 'dev',
    description: 'Программирование, архитектура сервисов и работа с реальными проектами.',
    format: 'Очно',
    duration: '9 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-dev.webp`,
    popular: true,
  },
  {
    id: 'dev-web',
    title: 'Веб-разработка',
    category: 'dev',
    description: 'Современный фронтенд и бэкенд: от вёрстки до развёртывания приложений.',
    format: 'Смешанный',
    duration: '8 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-dev-2.webp`,
    popular: false,
  },
  {
    id: 'dev-mobile',
    title: 'Мобильная разработка',
    category: 'dev',
    description: 'Приложения для iOS и Android, публикация в сторах и работа с API.',
    format: 'Онлайн',
    duration: '8 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-dev.webp`,
    popular: false,
  },
  {
    id: 'dev-backend',
    title: 'Backend-разработка',
    category: 'dev',
    description: 'Серверная логика, базы данных и высоконагруженные сервисы.',
    format: 'Онлайн',
    duration: '9 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-dev-2.webp`,
    popular: false,
  },
  {
    id: 'dev-game',
    title: 'Разработка игр',
    category: 'dev',
    description: 'Игровые движки, геймдизайн и командная разработка проектов.',
    format: 'Смешанный',
    duration: '10 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-vr.webp`,
    popular: false,
  },
  {
    id: 'dev-qa',
    title: 'Тестирование ПО',
    category: 'dev',
    description: 'Ручное и автоматизированное тестирование, работа с дефектами.',
    format: 'Онлайн',
    duration: '6 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-dev.webp`,
    popular: false,
  },
  {
    id: 'data-ai',
    title: 'Аналитика данных и искусственный интеллект',
    category: 'data',
    description: 'Работа с большими данными, машинное обучение и нейросети.',
    format: 'Очно',
    duration: '9 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-data.webp`,
    popular: true,
  },
  {
    id: 'data-ml',
    title: 'Машинное обучение',
    category: 'data',
    description: 'Модели, метрики и пайплайны обучения на практических задачах.',
    format: 'Онлайн',
    duration: '10 месяцев',
    level: 'Продвинутый',
    image: `${import.meta.env.BASE_URL}images/card-robot.webp`,
    popular: false,
  },
  {
    id: 'data-engineer',
    title: 'Инженерия данных',
    category: 'data',
    description: 'Хранилища, ETL-процессы и инфраструктура аналитических систем.',
    format: 'Смешанный',
    duration: '9 месяцев',
    level: 'Продвинутый',
    image: `${import.meta.env.BASE_URL}images/card-data-2.webp`,
    popular: false,
  },
  {
    id: 'data-analyst',
    title: 'Прикладной анализ данных',
    category: 'data',
    description: 'SQL, визуализация и принятие решений на основе данных.',
    format: 'Онлайн',
    duration: '7 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-data-2.webp`,
    popular: false,
  },
  {
    id: 'design-ux',
    title: 'UX/UI и цифровые продукты',
    category: 'design',
    description: 'Исследования, проектирование и дизайн современных сервисов.',
    format: 'Очно',
    duration: '8 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-design.webp`,
    popular: true,
  },
  {
    id: 'design-graphic',
    title: 'Графический дизайн',
    category: 'design',
    description: 'Композиция, типографика и айдентика для цифровой среды.',
    format: 'Смешанный',
    duration: '7 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-design.webp`,
    popular: false,
  },
  {
    id: 'design-motion',
    title: 'Моушн-дизайн',
    category: 'design',
    description: 'Анимация интерфейсов, видеографика и динамические сценарии.',
    format: 'Онлайн',
    duration: '8 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-vr.webp`,
    popular: false,
  },
  {
    id: 'business-marketing',
    title: 'Цифровой маркетинг',
    category: 'business',
    description: 'Продвижение продуктов, аналитика каналов и запуск кампаний.',
    format: 'Онлайн',
    duration: '6 месяцев',
    level: 'Начальный',
    image: `${import.meta.env.BASE_URL}images/card-business.webp`,
    popular: false,
  },
  {
    id: 'business-pm',
    title: 'Управление IT-проектами',
    category: 'business',
    description: 'Методологии, команды и поставка цифровых продуктов в срок.',
    format: 'Смешанный',
    duration: '7 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-business.webp`,
    popular: false,
  },
  {
    id: 'business-product',
    title: 'Продуктовый менеджмент',
    category: 'business',
    description: 'От гипотезы до метрик: полный цикл управления продуктом.',
    format: 'Онлайн',
    duration: '8 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-business-2.webp`,
    popular: false,
  },
  {
    id: 'security-info',
    title: 'Защита информации',
    category: 'security',
    description: 'Криптография, политики безопасности и защита инфраструктуры.',
    format: 'Очно',
    duration: '9 месяцев',
    level: 'Средний',
    image: `${import.meta.env.BASE_URL}images/card-security.webp`,
    popular: false,
  },
  {
    id: 'security-pentest',
    title: 'Тестирование на проникновение',
    category: 'security',
    description: 'Поиск уязвимостей, аудит систем и отчётность для команд.',
    format: 'Смешанный',
    duration: '10 месяцев',
    level: 'Продвинутый',
    image: `${import.meta.env.BASE_URL}images/card-security.webp`,
    popular: false,
  },
];
