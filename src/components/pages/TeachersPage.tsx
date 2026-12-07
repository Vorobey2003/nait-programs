import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Search } from 'lucide-react';
import { useRef, useState } from 'react';
import type { Teacher } from '../../data/teachers';
import { teacherHref, teacherPortrait, teacherSource, teachers } from '../../data/teachers';
import { StackPreview, TeacherStack } from './TeacherStack';
import './pages.css';
import './TeachersPage.css';

const order = [...teachers].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
const normalize = (value: string) => value.trim().toLowerCase().replaceAll('ё', 'е');

export function TeacherCards({ people }: { people: Teacher[] }) {
  return (
    <ul className="team-grid">
      {people.map((person) => (
        <li key={person.id}>
          <a className="team-card" href={teacherHref(person)} aria-label={`${person.name} — ${person.focus}`}>
            <div className="team-card-photo">
              <div className="team-card-image"><img src={teacherPortrait(person)} alt="" loading="lazy" /></div>
              <span className="team-card-arrow" aria-hidden="true"><ArrowUpRight size={20} /></span>
            </div>
            <div className="team-card-copy">
              <h3>{person.name}</h3>
              <p>{person.focus}</p>
              <StackPreview skills={person.skills} />
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TeachersPage() {
  const [query, setQuery] = useState('');
  const search = normalize(query);
  const visible = order.filter((item) => normalize([item.name, item.focus, ...item.skills].join(' ')).includes(search));
  return (
    <main>
      <section className="team-hero on-dark">
        <div className="container team-hero-inner">
          <a className="team-back" href="#/about"><ArrowLeft size={16} /> Об академии</a>
          <div className="team-hero-copy studio-enter">
            <h1 className="page-title">Кто учит <span>в НАИТ.</span></h1>
            <p>Познакомьтесь с преподавателями, узнайте, чем они занимаются и как ведут занятия.</p>
          </div>
        </div>
      </section>
      <section className="container page-section" aria-labelledby="team-list-title">
        <div className="team-list-head">
          <div>
            <h2 className="page-subtitle" id="team-list-title">Команда академии</h2>
            <p className="team-count" aria-live="polite">{search ? `Найдено: ${visible.length} из ${teachers.length}` : `${teachers.length} преподавателей`}</p>
          </div>
          <label className="team-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Поиск преподавателей" placeholder="Имя или технология" />
          </label>
        </div>
        {visible.length ? <TeacherCards people={visible} /> : <p className="team-empty">Поиск ничего не нашёл. Попробуйте имя, фамилию или технологию.</p>}
      </section>
    </main>
  );
}

export function TeacherPage({ teacher }: { teacher: Teacher | undefined }) {
  const stackTitle = useRef<HTMLHeadingElement>(null);

  if (!teacher) return (
    <main className="container page-head"><h1 className="page-title">Профиль не найден.</h1><a className="team-back" href="#/teachers"><ArrowLeft size={16} /> Все преподаватели</a></main>
  );

  const [firstName, ...surname] = teacher.name.split(' ');
  const showStack = () => {
    stackTitle.current?.focus({ preventScroll: true });
    stackTitle.current?.scrollIntoView();
  };

  return (
    <main>
      <section className="teacher-hero on-dark">
        <div className="container teacher-hero-inner">
          <a className="team-back" href="#/teachers"><ArrowLeft size={16} /> Все преподаватели</a>
          <div className="teacher-intro">
            <p className="teacher-role">Преподаватель НАИТ</p>
            <h1 className="teacher-name">{firstName} <span>{surname.join(' ')}</span></h1>
            <p className="teacher-focus">{teacher.focus}</p>
            <button className="teacher-jump" type="button" onClick={showStack}>Стек и опыт <span><ArrowDown size={18} /></span></button>
          </div>
          <figure className="teacher-portrait">
            <div className="teacher-portrait-image">
              <img src={teacherPortrait(teacher, 'jpg')} alt={teacher.name} fetchPriority="high" />
            </div>
          </figure>
        </div>
      </section>
      <div className="container teacher-details">
        <TeacherStack skills={teacher.skills} titleRef={stackTitle} />
        <section className="teacher-story" aria-labelledby="teacher-story-title">
          <h2 className="page-subtitle" id="teacher-story-title">О преподавателе</h2>
          <div className="teacher-facts">
            <article><h3>Как ведёт занятия</h3><p>{teacher.approach}</p></article>
            <article><h3>Опыт и образование</h3><p>{teacher.background}</p></article>
          </div>
        </section>
        <section className="editorial-end teacher-end">
          <a className="studio-text-link" href={teacherSource(teacher)}>Профиль на сайте НАИТ <ArrowUpRight size={17} /></a>
          <a className="btn btn-lime" href="#/programs">Посмотреть программы <ArrowRight /></a>
        </section>
      </div>
    </main>
  );
}
