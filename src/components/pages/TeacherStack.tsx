import { Atom, Box, Database, Film, GitBranch, PenTool, Terminal } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { RefObject } from 'react';

type Family = 'code' | 'visual' | 'systems';
type Mark = string | LucideIcon;
type Technology = [mark: Mark, family: Family];

const technologies: Record<string, Technology> = {
  TypeScript: ['TS', 'code'],
  JavaScript: ['JS', 'code'],
  Python: ['Py', 'code'],
  React: [Atom, 'code'],
  'Vue.js': ['V', 'code'],
  'Node.js': ['Node', 'code'],
  'C#': ['C#', 'code'],
  'C++': ['C++', 'code'],
  PHP: ['PHP', 'code'],
  HTML: ['HTML', 'code'],
  CSS: ['CSS', 'code'],
  Kotlin: ['Kt', 'code'],
  Java: ['Java', 'code'],
  SQL: [Database, 'systems'],
  'Базы данных': [Database, 'systems'],
  Git: [GitBranch, 'systems'],
  Docker: ['DK', 'systems'],
  Figma: [PenTool, 'visual'],
  Photoshop: ['Ps', 'visual'],
  Illustrator: ['Ai', 'visual'],
  Blender: [Box, 'visual'],
  '3ds Max': ['3DS', 'visual'],
  ZBrush: ['ZB', 'visual'],
  'Substance Painter': ['Pt', 'visual'],
  nanoCAD: ['CAD', 'visual'],
  Aseprite: ['As', 'visual'],
  Tinkercad: ['TC', 'visual'],
  Vegas: [Film, 'visual'],
  'Веб-дизайн': [PenTool, 'visual'],
  '2D-графика': [PenTool, 'visual'],
  '3D-графика': [Box, 'visual'],
  '3D-моделирование': [Box, 'visual'],
  '3D-анимация': [Box, 'visual'],
  '3D и анимация': [Box, 'visual'],
  '2D и 3D': [Box, 'visual'],
};

const groups: { family: Family; title: string }[] = [
  { family: 'code', title: 'Программирование' },
  { family: 'visual', title: 'Дизайн и 3D' },
  { family: 'systems', title: 'Данные и инструменты' },
];
const generic: Technology = [Terminal, 'systems'];
const definition = (skill: string) => technologies[skill] ?? generic;

function SkillMark({ skill }: { skill: string }) {
  const [Mark, family] = definition(skill);
  return (
    <span className="skill-mark" aria-hidden="true" data-family={family}>
      {typeof Mark === 'string' ? Mark : <Mark size={22} strokeWidth={1.8} />}
    </span>
  );
}

export function StackPreview({ skills }: { skills: string[] }) {
  const families = new Set(skills.map((skill) => definition(skill)[1]));
  const varied = [...families].flatMap((family) => skills.find((skill) => definition(skill)[1] === family) ?? []);
  const sample = [...new Set([...skills.slice(0, 2), ...varied, ...skills])].slice(0, 4);
  return (
    <ul className="stack-preview" aria-label="Технологии">
      {sample.map((skill) => <li key={skill} title={skill}><SkillMark skill={skill} /><span className="visually-hidden">{skill}</span></li>)}
      {skills.length > sample.length && <li className="stack-more" aria-label={`Ещё ${skills.length - sample.length} технологий`}>+{skills.length - sample.length}</li>}
    </ul>
  );
}

export function TeacherStack({ skills, titleRef }: { skills: string[]; titleRef: RefObject<HTMLHeadingElement | null> }) {
  return (
    <section className="teacher-stack" aria-labelledby="teacher-stack-title">
      <h2 className="page-subtitle" id="teacher-stack-title" ref={titleRef} tabIndex={-1}>Технологии и инструменты</h2>
      <div className="teacher-stack-groups">
        {groups.map(({ family, title }) => {
          const items = skills.filter((skill) => definition(skill)[1] === family);
          return items.length > 0 && (
            <div key={family}>
              <h3>{title}</h3>
              <ul>
                {items.map((skill) => <li key={skill}><SkillMark skill={skill} /><span>{skill}</span></li>)}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
