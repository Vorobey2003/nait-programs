import type { Program } from './programs';

const base = import.meta.env.BASE_URL;

export function programCover(program: Program) {
  switch (program.id) {
    case 'tech-code': return base + 'images/campaign-code.webp';
    case 'tech-ai': return base + 'images/campaign-ai.webp';
    case 'graph-design': return base + 'images/campaign-design.webp';
    default: return program.image;
  }
}

export const programNotes: Partial<Record<string, { text: string; url: string }>> = {
  'prep-basics': {
    text: 'Ребята учатся работать с файлами, документами и изображениями, искать информацию и безопасно пользоваться интернетом. Итогом может стать презентация или простая графическая работа.',
    url: 'https://наит.рф/course/osnovy-kompyuternoy-gramotnosti/',
  },
  'prep-code': {
    text: 'Ребята знакомятся со Scratch, собирают программы из блоков и придумывают собственный проект, который можно показать на занятии.',
    url: 'https://наит.рф/course/osnovy-programmirovaniya/',
  },
  'tech-ai': {
    text: 'Ученики знакомятся с принципами машинного обучения, используют Python и пробуют применять нейросети к задачам с данными.',
    url: 'https://наит.рф/neyroseti-dlya-detey-v-nait/',
  },
  'graph-design': {
    text: 'Ученики работают с растровой и векторной графикой. Среди задач графического факультета — иллюстрации, логотипы и материалы для печати.',
    url: 'https://наит.рф/graficheskiy-fakultet/',
  },
};
