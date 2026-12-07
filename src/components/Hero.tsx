import { ArrowRight, GraduationCap, Layers, Play, Users } from 'lucide-react';
import './Hero.css';

interface HeroProps {
  onPickProgram: () => void;
}

export function Hero({ onPickProgram }: HeroProps) {
  return (
    <section className="hero on-dark">
      <div className="hero-inner container">
        <div className="hero-content reveal in">
          <p className="hero-overtitle">Каталог программ</p>
          <h1 className="hero-title">
            Образовательные
            <br />
            программы
            <br />
            наит<span className="hero-dot">.</span>
          </h1>
          <p className="hero-description">
            Современные программы в сфере IT, дизайна и искусственного интеллекта. Практика, проекты
            и реальный опыт с первого курса.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-lime" onClick={onPickProgram}>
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
                <dt className="visually-hidden">Направлений</dt>
                <dd className="hero-stat-value">12</dd>
                <dd className="hero-stat-label">направлений</dd>
              </div>
            </div>
            <div className="hero-stat">
              <GraduationCap className="hero-stat-icon" aria-hidden="true" />
              <div>
                <dt className="visually-hidden">Программ</dt>
                <dd className="hero-stat-value">20+</dd>
                <dd className="hero-stat-label">программ</dd>
              </div>
            </div>
            <div className="hero-stat">
              <Users className="hero-stat-icon" aria-hidden="true" />
              <div>
                <dt className="visually-hidden">Студентов</dt>
                <dd className="hero-stat-value">1 200+</dd>
                <dd className="hero-stat-label">студентов</dd>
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
            src={import.meta.env.BASE_URL + "images/hero-student.webp"}
            alt=""
            width="640"
            height="640"
          />
        </div>
      </div>
    </section>
  );
}
