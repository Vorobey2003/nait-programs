import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import { faculties } from '../../data/programs';
import './pages.css';

export function ProjectsPage() {
  useReveal();
  return (
    <main>
      <div className="page-head container">
        <p className="page-overtitle">Проекты</p>
        <h1 className="page-title">Проектная работа — ядро обучения</h1>
        <p className="page-text">
          Каждая программа НАИТ построена вокруг практических работ. Ученик получает задачу, собирает
          проект самостоятельно или в команде и защищает результат. Так портфолио формируется на
          протяжении всего обучения.
        </p>
      </div>

      <section className="page-section container" aria-labelledby="format-title">
        <h2 className="page-subtitle reveal" id="format-title">
          Как устроен каждый проект
        </h2>
        <ol className="admission-steps">
          <li className="reveal">
            <span className="admission-number">1</span>
            <div>
              <strong>Задача</strong>
              <p>Преподаватель формулирует цель и критерии — как в реальной работе, а не «на отметку».</p>
            </div>
          </li>
          <li className="reveal">
            <span className="admission-number">2</span>
            <div>
              <strong>Роли в команде</strong>
              <p>Ребята распределяют роли, составляют план и собирают проект сами.</p>
            </div>
          </li>
          <li className="reveal">
            <span className="admission-number">3</span>
            <div>
              <strong>Защита</strong>
              <p>Ученик показывает работу и объясняет решения — навык презентации результата.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="page-section container" aria-labelledby="amount-title">
        <div className="page-visual reveal">
          <img
            src={import.meta.env.BASE_URL + 'images/concept-team.webp'}
            alt="Команда подростков обсуждает проект за ноутбуком — визуальный концепт проектной работы"
            loading="lazy"
          />
        </div>
        <h2 className="page-subtitle reveal" id="amount-title">
          Что создают ребята на каждом факультете
        </h2>
        <ul className="price-list">
          {faculties.map((f) => (
            <li key={f.id} className="reveal">
              <span className="faculty-accent" style={{ background: f.accent }} aria-hidden="true" />
              <strong>{f.title}</strong>
              <span className="price-age">{f.age}</span>
              <ul className="price-details">
                <li>{f.description}</li>
              </ul>
            </li>
          ))}
        </ul>
        <p className="page-note reveal">
          Конкретные ученические кейсы и подтверждённые числа по проектам дополнят этот раздел после
          согласования публикации с академией — сейчас мы показываем только подтверждённый формат.
        </p>
      </section>

      <section className="page-cta container reveal">
        <div className="page-cta-box on-dark">
          <h2 className="page-subtitle">Первый проект начинается с первого занятия</h2>
          <div className="home-cta-actions">
            <a className="btn btn-lime" href="#/programs">
              Выбрать программу <ArrowRight />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
