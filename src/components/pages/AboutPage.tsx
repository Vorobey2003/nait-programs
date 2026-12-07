import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { contacts } from '../../data/programs';
import { teachers } from '../../data/teachers';
import { TeacherCards } from './TeachersPage';
import './pages.css';

export function AboutPage() {
  return (
    <main>
      <section className="editorial-head about-cover on-dark">
        <div className="container editorial-split">
          <div className="studio-enter">
            <p className="page-overtitle studio-label">Об академии</p>
            <h1 className="page-title">Интеллект, который становится <em>действием.</em></h1>
            <p className="page-text">
              НАИТ — Новосибирская академия информационных технологий для ребят 7–17 лет.
              Здесь школьники осваивают программирование, дизайн и 3D и применяют новые навыки в своих работах.
            </p>
            <a className="btn btn-lime" href="#/how-it-works">Как устроено обучение <ArrowRight /></a>
          </div>
          <figure className="about-photo">
            <img src={import.meta.env.BASE_URL + 'images/class-14.webp'} alt="Преподаватель помогает ученице за компьютером" />
            <img src={import.meta.env.BASE_URL + 'images/class-11.webp'} alt="" loading="lazy" />
          </figure>
        </div>
      </section>

      <section className="page-section container editorial-intro about-intro">
        <h2 className="page-subtitle">Больше самостоятельности с каждым этапом.</h2>
        <div>
          <p>Младшие пробуют разные занятия и находят, что им интересно. Старшие могут глубже заниматься разработкой, дизайном или 3D. В группе 6–12 учеников, поэтому у преподавателя есть время обсудить решения каждого.</p>
          <a className="home-link" href={contacts.orgInfo}>Лицензия и сведения об академии <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="page-section container" aria-labelledby="teachers-title">
        <div className="team-list-head">
          <h2 className="page-subtitle" id="teachers-title">Преподаватели</h2>
          <a className="home-link" href="#/teachers">Все {teachers.length} преподавателей <ArrowUpRight size={17} /></a>
        </div>
        <TeacherCards people={teachers.slice(0, 4)} />
      </section>

      <section className="container editorial-end">
        <div><h2 className="page-subtitle">НАИТ в Новосибирске</h2><p>{contacts.address}</p></div>
        <a className="btn btn-lime" href="#/life">Посмотреть, как проходят занятия <ArrowRight /></a>
      </section>
    </main>
  );
}
