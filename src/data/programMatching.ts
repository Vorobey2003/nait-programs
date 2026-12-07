import { programs, topicById } from './programs';
import type { FacultyId, Program, TopicId } from './programs';

export type AgeGroup = 'junior' | 'teen' | 'any';
export type Experience = 'new' | 'tried' | 'projects' | 'unsure';
export type Goal = 'explore' | 'make' | 'deepen';

export interface QuizAnswers {
  age: AgeGroup | null;
  interests: TopicId[];
  experience: Experience | null;
  goal: Goal | null;
}

const introductions = new Set(['prep-basics', 'prep-code', 'tech-code', 'graph-design']);
const projectDirections = new Set([
  'prep-basics', 'prep-web', 'prep-games', 'prep-3d',
  'tech-apps', 'tech-games', 'tech-web', 'tech-ai',
  'graph-design', 'graph-web', 'graph-3d', 'graph-anim', 'graph-video',
]);

export function recommendPrograms(answers: QuizAnswers, preferred?: FacultyId) {
  const { age, interests, experience, goal } = answers;
  const matches = programs.flatMap((program) => {
    if (age === 'junior' && program.faculty !== 'prep') return [];
    if (age === 'teen' && program.faculty === 'prep') return [];
    if (experience === 'new' && !program.entry) return [];

    const commonTopics = interests.filter((topic) => program.topics.includes(topic));
    if (interests.length && !commonTopics.length) return [];

    const startsHere = introductions.has(program.id);
    const projectDirection = projectDirections.has(program.id);
    const specialized = !startsHere;
    let score = commonTopics.length * 6;
    const reasons = commonTopics.length ? ['Интересы: ' + commonTopics.map((topic) => topicById[topic].title.toLowerCase()).join(', ')] : [];
    if (interests.includes(program.topics[0])) score += 3;
    if (program.faculty === preferred) score += 2;

    if (experience === 'new') reasons.push('Подходит для старта');
    if (experience === 'tried' && program.entry && specialized) {
      score += 2;
      reasons.push('Есть куда применить первые навыки');
    }
    if (experience === 'projects' && !program.entry) {
      score += 4;
      reasons.push('Можно рассмотреть с опытом');
    }
    if (experience === 'unsure' && program.entry) score += 1;

    if (goal === 'explore' && startsHere) {
      score += 4;
      reasons.push('Знакомство с направлением');
    }
    if (goal === 'make' && projectDirection) {
      score += 4;
      reasons.push('Есть проектная практика по теме');
    }
    if (goal === 'deepen' && specialized) {
      score += 3;
      reasons.push('Отдельное направление для углубления');
    }
    if (!reasons.length) reasons.push(program.entry ? 'Можно начать с основ' : 'Уровень стоит уточнить в академии');

    return [{ program, score, reasons }];
  }).sort((a, b) => b.score - a.score);

  // With no topic preference, show different faculties before filling any remaining slots.
  const diverse = new Map<Program['faculty'], (typeof matches)[number]>();
  if (!interests.length && goal === 'explore') {
    for (const match of matches) {
      if (!diverse.has(match.program.faculty)) diverse.set(match.program.faculty, match);
    }
  }

  const ordered = [...diverse.values(), ...matches.filter((item) => diverse.get(item.program.faculty) !== item)];
  return { total: matches.length, items: ordered.slice(0, 4) };
}
