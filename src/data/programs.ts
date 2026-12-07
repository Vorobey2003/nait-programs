const base = import.meta.env.BASE_URL;

export type FacultyId = 'prep' | 'tech' | 'graph';

export interface Faculty {
  id: FacultyId;
  title: string;
  chip: string;
  age: string;
  description: string;
  duration: string;
  intensity: string;
  groupSize: string;
  projects: string;
  priceMonthly: string;
  priceYear: string | null;
  accent: string;
}

export const faculties: Faculty[] = [
  {
    id: 'prep',
    title: 'Подготовительный факультет',
    chip: 'Подготовительный',
    age: '7–10 лет',
    description: 'Первые шаги в технологиях: компьютерная грамотность, логика, простые проекты и игры.',
    duration: '3 года',
    intensity: '3 ч/нед · 108 ч/год',
    groupSize: '6–12 учеников',
    projects: '30+ проектов за курс',
    priceMonthly: '6 000 ₽/мес',
    priceYear: null,
    accent: '#D9F478',
  },
  {
    id: 'tech',
    title: 'Технический факультет',
    chip: 'Технический',
    age: '11–17 лет',
    description: 'Программирование на C++, C#, Python и Java, приложения, игры, нейросети и сети.',
    duration: '3–5 лет',
    intensity: '4 ч/нед · 135 ч/год',
    groupSize: '6–12 учеников',
    projects: '50+ проектов за курс',
    priceMonthly: '7 000 ₽/мес',
    priceYear: '6 700 ₽/мес при оплате за год',
    accent: '#3445DB',
  },
  {
    id: 'graph',
    title: 'Графический факультет',
    chip: 'Графический',
    age: '11–17 лет',
    description: 'Дизайн, 3D, анимация и видеомонтаж в Photoshop, Blender, Premiere Pro и Figma.',
    duration: '3–5 лет',
    intensity: '4 ч/нед · 135 ч/год',
    groupSize: '6–12 учеников',
    projects: '50+ проектов за курс',
    priceMonthly: '7 000 ₽/мес',
    priceYear: '6 700 ₽/мес при оплате за год',
    accent: '#CED6FF',
  },
];

export const facultyById: Record<FacultyId, Faculty> = Object.fromEntries(
  faculties.map((f) => [f.id, f]),
) as Record<FacultyId, Faculty>;

export type TopicId = 'code' | 'apps' | 'games' | 'web' | 'ai' | 'sec' | 'design' | '3d' | 'video';

export interface Topic {
  id: TopicId;
  title: string;
}

export const topics: Topic[] = [
  { id: 'code', title: 'Программирование' },
  { id: 'apps', title: 'Приложения' },
  { id: 'games', title: 'Игры' },
  { id: 'web', title: 'Веб' },
  { id: 'ai', title: 'Нейросети' },
  { id: 'sec', title: 'Сети и безопасность' },
  { id: 'design', title: 'Дизайн' },
  { id: '3d', title: '3D и анимация' },
  { id: 'video', title: 'Видеомонтаж' },
];

export const topicById: Record<TopicId, Topic> = Object.fromEntries(
  topics.map((t) => [t.id, t]),
) as Record<TopicId, Topic>;

export interface Program {
  id: string;
  title: string;
  faculty: FacultyId;
  topics: TopicId[];
  entry: boolean;
  description: string;
  image: string;
  popular: boolean;
}

export const programs: Program[] = [
  {
    id: 'prep-basics',
    title: 'Основы компьютерной грамотности',
    faculty: 'prep',
    topics: ['apps', 'web'],
    entry: true,
    description: 'Работа с текстами, графикой и безопасным интернетом. Первые осмысленные проекты.',
    image: `${base}images/class-1.webp`,
    popular: false,
  },
  {
    id: 'prep-design',
    title: 'Основы графического дизайна',
    faculty: 'prep',
    topics: ['design'],
    entry: true,
    description: 'Создание простых визуальных проектов и первое знакомство с композицией.',
    image: `${base}images/class-12.webp`,
    popular: false,
  },
  {
    id: 'prep-web',
    title: 'Основы веб-дизайна',
    faculty: 'prep',
    topics: ['web', 'design'],
    entry: true,
    description: 'Основы создания и оформления веб-сайтов в игровом формате.',
    image: `${base}images/class-7.webp`,
    popular: false,
  },
  {
    id: 'prep-code',
    title: 'Основы программирования',
    faculty: 'prep',
    topics: ['code'],
    entry: true,
    description: 'Введение в программирование и логическое мышление через практику.',
    image: `${base}images/class-10.webp`,
    popular: true,
  },
  {
    id: 'prep-games',
    title: 'Основы разработки игр',
    faculty: 'prep',
    topics: ['games', 'code'],
    entry: true,
    description: 'Создание простых игр и интерактивных проектов.',
    image: `${base}images/hero-class.webp`,
    popular: false,
  },
  {
    id: 'prep-3d',
    title: 'Основы 3D-моделирования и анимации',
    faculty: 'prep',
    topics: ['3d'],
    entry: true,
    description: 'Введение в создание 3D-моделей и анимации.',
    image: `${base}images/class-13.webp`,
    popular: false,
  },
  {
    id: 'tech-code',
    title: 'Программирование',
    faculty: 'tech',
    topics: ['code'],
    entry: true,
    description: 'Языки C++, C#, Python и Java. От основ к собственным сервисам и приложениям.',
    image: `${base}images/class-8.webp`,
    popular: true,
  },
  {
    id: 'tech-apps',
    title: 'Создание приложений',
    faculty: 'tech',
    topics: ['apps', 'code'],
    entry: true,
    description: 'Настольные и мобильные приложения — от идеи до работающего продукта.',
    image: `${base}images/class-6.webp`,
    popular: false,
  },
  {
    id: 'tech-games',
    title: 'Игровая разработка',
    faculty: 'tech',
    topics: ['games', 'code'],
    entry: true,
    description: 'Работа с игровыми движками и командная разработка собственных игр.',
    image: `${base}images/hero-class.webp`,
    popular: false,
  },
  {
    id: 'tech-web',
    title: 'Веб-разработка и боты',
    faculty: 'tech',
    topics: ['web', 'code'],
    entry: true,
    description: 'Создание веб-приложений и ботов для реальных задач.',
    image: `${base}images/class-7.webp`,
    popular: false,
  },
  {
    id: 'tech-ai',
    title: 'Нейросети',
    faculty: 'tech',
    topics: ['ai', 'code'],
    entry: false,
    description: 'Разработка и обучение нейронных сетей на практических задачах.',
    image: `${base}images/class-5.webp`,
    popular: false,
  },
  {
    id: 'tech-sec',
    title: 'Сетевое администрирование и кибербезопасность',
    faculty: 'tech',
    topics: ['sec'],
    entry: false,
    description: 'Создание и защита компьютерных сетей, основы безопасной работы.',
    image: `${base}images/class-16.webp`,
    popular: false,
  },
  {
    id: 'graph-design',
    title: 'Графический дизайн',
    faculty: 'graph',
    topics: ['design'],
    entry: true,
    description: 'Создание визуальных элементов и брендинга в Adobe Photoshop и Figma.',
    image: `${base}images/class-12.webp`,
    popular: true,
  },
  {
    id: 'graph-web',
    title: 'Веб-дизайн',
    faculty: 'graph',
    topics: ['web', 'design'],
    entry: true,
    description: 'Дизайн и разработка веб-сайтов, удобных и выразительных.',
    image: `${base}images/class-7.webp`,
    popular: false,
  },
  {
    id: 'graph-3d',
    title: '3D-моделирование',
    faculty: 'graph',
    topics: ['3d'],
    entry: true,
    description: 'Создание трёхмерных моделей и сцен в Blender.',
    image: `${base}images/class-13.webp`,
    popular: false,
  },
  {
    id: 'graph-anim',
    title: 'Анимация',
    faculty: 'graph',
    topics: ['3d', 'video'],
    entry: true,
    description: 'Разработка анимационных проектов от раскадровки до рендера.',
    image: `${base}images/class-9.webp`,
    popular: false,
  },
  {
    id: 'graph-master',
    title: 'Веб-мастеринг',
    faculty: 'graph',
    topics: ['web'],
    entry: false,
    description: 'Управление и оптимизация веб-сайтов, публикация и поддержка.',
    image: `${base}images/class-1.webp`,
    popular: false,
  },
  {
    id: 'graph-video',
    title: 'Видеомонтаж',
    faculty: 'graph',
    topics: ['video'],
    entry: true,
    description: 'Создание и редактирование видеоматериалов в Adobe Premiere Pro.',
    image: `${base}images/class-15.webp`,
    popular: false,
  },
];

export interface Teacher {
  name: string;
  quote: string;
  photo: string;
}

export const teachers: Teacher[] = [
  {
    name: 'Антон Старков',
    quote: 'Освоить можно любой навык, главное — приложить достаточно усилий!',
    photo: `${base}images/teacher-starkov.webp`,
  },
  {
    name: 'Евгений Петроченко',
    quote: 'Вдохновляю на изучение, открываю двери в IT!',
    photo: `${base}images/teacher-petrochenko.webp`,
  },
  {
    name: 'Виктория Лабузова',
    quote: 'Строим будущее с каждым кодом!',
    photo: `${base}images/teacher-labuzova.webp`,
  },
  {
    name: 'Пётр Кривенький',
    quote: 'IT — это творчество, вдохновение и бесконечные возможности!',
    photo: `${base}images/teacher-krivenkiy.webp`,
  },
  {
    name: 'Никита Куликов',
    quote: 'Вопросы есть, ответы тоже найдутся!',
    photo: `${base}images/teacher-kulikov.webp`,
  },
  {
    name: 'Вадим Астафуров',
    quote: 'IT — это творчество, свобода и безграничные возможности!',
    photo: `${base}images/teacher-astafurov.webp`,
  },
];

export const contacts = {
  phones: ['+7 (383) 227-87-08', '+7 (383) 299-45-52'],
  phoneHrefs: ['tel:+73832278708', 'tel:+73832994552'],
  email: '2994552@mail.ru',
  telegram: 'https://t.me/nait_nsk',
  vk: 'https://vk.com/nait_nsk',
  reviews: 'https://наит.рф/otzyvy/',
  gallery: 'https://наит.рф/fotogalereya/',
  site: 'https://наит.рф',
  address: 'Новосибирск, Красный проспект, 320/1',
  hours: ['пн–пт 9:00–20:00', 'сб–вс 9:00–18:00'],
  license: 'Л035-01199-54/01083384',
};

export const partnerLogos = [
  { name: 'Сбер', logo: `${base}images/logo-sber.webp` },
  { name: 'Тинькофф', logo: `${base}images/logo-tinkoff.webp` },
  { name: 'Яндекс', logo: `${base}images/logo-yandex.webp` },
  { name: 'Kaspersky', logo: `${base}images/logo-kaspersky.webp` },
];
