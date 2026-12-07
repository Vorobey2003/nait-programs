import { ArrowDown, ArrowRight, ArrowUpRight, Box, Gamepad2, LayoutTemplate } from 'lucide-react';
import { useRef, useState } from 'react';
import { GameDemo, ModelDemo, WebDemo } from './ProjectDemos';
import './pages.css';
import './projects.css';

const examples = [
  {
    title: 'Игра в Scratch',
    task: 'Придумай правила, настрой движение героя и проверь, что происходит, когда он касается предмета.',
    href: '#/program/prep-code',
    label: 'Основы программирования',
    icon: Gamepad2,
    Demo: GameDemo,
  },
  {
    title: 'Адаптивный сайт',
    task: 'Собери первый экран и проверь, как меняется его композиция на телефоне. Текст и действия должны оставаться на виду.',
    href: '#/program/tech-web',
    label: 'Веб-разработка и боты',
    icon: LayoutTemplate,
    Demo: WebDemo,
  },
  {
    title: 'Сцена в Blender',
    task: 'Собери объект, выбери ракурс и настрой свет. Проверь, как форма выглядит с разных сторон.',
    href: '#/program/graph-3d',
    label: '3D-моделирование',
    icon: Box,
    Demo: ModelDemo,
  },
];

export function ProjectsPage() {
  const [selected, setSelected] = useState(0);
  const workbenchRef = useRef<HTMLElement>(null);
  const { title, task, href, label, Demo } = examples[selected];

  function showDemos() {
    workbenchRef.current?.scrollIntoView({ block: 'start' });
    workbenchRef.current?.focus({ preventScroll: true });
  }

  return (
    <main className="studio-projects">
      <section className="project-hero on-dark">
        <img className="project-hero-photo" src={import.meta.env.BASE_URL + 'images/campaign-projects.webp'} alt="" fetchPriority="high" />
        <div className="container project-hero-inner">
          <div className="studio-enter">
            <p className="page-overtitle studio-label">Проекты</p>
            <h1>От идеи<br />к <em>делу.</em></h1>
            <p className="page-text">Напиши игру, собери сайт или создай 3D-сцену. Всё начинается с идеи, которую хочется проверить.</p>
            <button type="button" className="btn btn-lime" onClick={showDemos}>Попробовать демо <ArrowDown /></button>
          </div>
        </div>
        <small className="project-hero-caption">Иллюстрация проектной работы</small>
      </section>

      <section className="container project-lab" aria-labelledby="example-title" ref={workbenchRef} tabIndex={-1}>
        <div className="project-lab-heading">
          <h2 className="page-subtitle" id="example-title">Мастерская проектов</h2>
          <p>Интерактивные примеры учебных задач.</p>
        </div>
        <div className="project-select" role="group" aria-label="Выбрать демонстрацию">
          {examples.map((example, index) => (
            <button key={example.href} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <example.icon size={19} aria-hidden="true" />{example.title}
            </button>
          ))}
        </div>
        <div className="project-feature on-dark" key={title}>
          <div className="project-feature-copy studio-enter">
            <h3>{title}</h3>
            <p>{task}</p>
            <a href={href} className="studio-text-link">{label} <ArrowUpRight size={18} /></a>
          </div>
          <Demo />
        </div>
      </section>

      <section className="container page-section">
        <div className="studio-callout on-dark">
          <div><h2 className="page-subtitle">У каждой работы есть автор.</h2><p>На защите ребята показывают результат, объясняют решения и отвечают на вопросы.</p></div>
          <a className="btn btn-lime" href="#/how-it-works">Посмотреть путь ученика <ArrowRight /></a>
        </div>
      </section>
    </main>
  );
}
