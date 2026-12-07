import { ArrowRight, GraduationCap, Layers, Play, Users } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onOpenQuiz: () => void;
}

export function Hero({ onOpenQuiz }: HeroProps) {
  return (
    <section className="hero on-dark">
      <div className="hero-inner container">
        <div className="hero-content reveal in">
          <p className="hero-overtitle">Академия технологий для детей и подростков</p>
          <h1 className="hero-title">
            Учись<span className="hero-dot">.</span>
            <br />
            Создавай<span className="hero-dot">.</span>
            <br />
            Меняй мир<span className="hero-dot">.</span>
          </h1>
          <p className="hero-description">
            НАИТ — Новосибирская академия информационных технологий. Программирование, дизайн и 3D
            для ребят 7–17 лет: небольшие группы, практика и проекты, которые видно родителям.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-lime" onClick={onOpenQuiz}>
              Подобрать программу <ArrowRight />
            </button>
            <a href="#/how-it-works" className="btn btn-outline-light">
              <Play className="hero-play" /> Как устроено обучение
            </a>
          </div>
          <dl className="hero-stats">
            <div className="hero-stat">
              <Layers className="hero-stat-icon" aria-hidden="true" />
              <div>
                <dt className="visually-hidden">Факультетов</dt>
                <dd className="hero-stat-value">3</dd>
                <dd className="hero-stat-label">факультета</dd>
              </div>
            </div>
            <div className="hero-stat">
              <GraduationCap className="hero-stat-icon" aria-hidden="true" />
              <div>
                <dt className="visually-hidden">Возраст учеников</dt>
                <dd className="hero-stat-value">7–17</dd>
                <dd className="hero-stat-label">лет</dd>
              </div>
            </div>
            <div className="hero-stat">
              <Users className="hero-stat-icon" aria-hidden="true" />
              <div>
                <dt className="visually-hidden">Размер группы</dt>
                <dd className="hero-stat-value">6–12</dd>
                <dd className="hero-stat-label">в группе</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <svg className="hero-geometry" viewBox="0 0 700 520" fill="none">
            <rect
              x="30"
              y="150"
              width="340"
              height="470"
              rx="48"
              fill="#3445DB"
              transform="rotate(-11 30 150)"
            />
            <rect
              x="360"
              y="-20"
              width="340"
              height="470"
              rx="48"
              fill="#D9F478"
              transform="rotate(13 360 -20)"
            />
          </svg>
          <img
            className="hero-photo"
            src={import.meta.env.BASE_URL + 'images/hero-class.webp'}
            alt="Ученик НАИТ за занятием в компьютерном классе"
            width="760"
            height="520"
          />
        </div>
      </div>
    </section>
  );
}
