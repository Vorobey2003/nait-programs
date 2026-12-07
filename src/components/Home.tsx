import { ArrowRight } from 'lucide-react';
import { Hero } from './Hero';
import { CareerQuizBanner } from './CareerQuizBanner';
import { useReveal } from '../hooks/useReveal';
import { contacts, faculties, partnerLogos } from '../data/programs';
import './Home.css';

interface HomeProps {
  onOpenQuiz: () => void;
  onOpenContact: () => void;
}

export function Home({ onOpenQuiz, onOpenContact }: HomeProps) {
  useReveal();

  return (
    <main>
      <Hero onOpenQuiz={onOpenQuiz} />

      <section className="home-section container" aria-labelledby="faculties-title">
        <div className="home-section-header reveal">
          <p className="home-overtitle">Направления обучения</p>
          <h2 className="home-title" id="faculties-title">
            Три факультета — три возрастных траектории
          </h2>
        </div>
        <ul className="faculty-list">
          {faculties.map((f) => (
            <li key={f.id} className="reveal">
              <a className="faculty-card" href={`#/programs`} aria-label={f.title}>
                <span className="faculty-accent" style={{ background: f.accent }} aria-hidden="true" />
                <span className="faculty-chip">{f.chip}</span>
                <span className="faculty-age">{f.age}</span>
                <span className="faculty-desc">{f.description}</span>
                <span className="faculty-meta">
                  {f.duration} · {f.intensity}
                </span>
                <span className="faculty-price">{f.priceMonthly}</span>
                <span className="faculty-link">
                  Программы факультета <ArrowRight size={16} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="practice on-dark" aria-labelledby="practice-title">
        <div className="practice-inner container">
          <div className="practice-media reveal">
            <img
              src={import.meta.env.BASE_URL + 'images/class-14.webp'}
              alt="Преподаватель НАИТ помогает ученице за компьютером"
              loading="lazy"
            />
          </div>
          <div className="practice-content reveal">
            <p className="home-overtitle">Практика, а не лекции</p>
            <h2 className="home-title" id="practice-title">
              Каждая программа завершается реальной работой
            </h2>
            <p className="practice-text">
              Ученики делают собственные сайты, игры, приложения и 3D-сцены. За курс ребята создают
              десятки проектов и показывают их на защите.
            </p>
            <ol className="practice-steps">
              <li>
                <strong>Задача</strong>
                <span>Преподаватель формулирует цель и критерии результата.</span>
              </li>
              <li>
                <strong>Работа в команде</strong>
                <span>Ученики распределяют роли и собирают проект сами.</span>
              </li>
              <li>
                <strong>Защита</strong>
                <span>Ребёнок показывает работу и объясняет принятые решения.</span>
              </li>
            </ol>
            <a className="btn btn-lime" href="#/projects">
              Смотреть проектную работу <ArrowRight />
            </a>
          </div>
        </div>
      </section>

      <section className="home-section container" aria-labelledby="steps-title">
        <div className="home-section-header reveal">
          <p className="home-overtitle">Как устроено обучение</p>
          <h2 className="home-title" id="steps-title">
            Путь от первого занятия до готового проекта
          </h2>
        </div>
        <ol className="steps-list">
          <li className="reveal">
            <span className="step-number">01</span>
            <h3>Начало</h3>
            <p>Диагностика интересов и уровня. Подбор программы и группы с учётом возраста и подготовки.</p>
          </li>
          <li className="reveal">
            <span className="step-number">02</span>
            <h3>Обучение</h3>
            <p>Темы связаны с проверяемыми навыками. Преподаватель фиксирует результат практической работы.</p>
          </li>
          <li className="reveal">
            <span className="step-number">03</span>
            <h3>Проект</h3>
            <p>Ученик применяет знания, показывает работу и объясняет решения. Портфолио растёт каждый год.</p>
          </li>
          <li className="reveal">
            <span className="step-number">04</span>
            <h3>Следующий шаг</h3>
            <p>Понятные цели на следующий год, выбор специализации и профессиональные пробы по готовности.</p>
          </li>
        </ol>
        <div className="reveal">
          <a className="home-link" href="#/how-it-works">
            Подробнее о модели обучения <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="facts on-dark" aria-labelledby="facts-title">
        <div className="facts-inner container">
          <div className="reveal">
            <p className="home-overtitle">Проверяемые факты</p>
            <h2 className="home-title" id="facts-title">
              Академия с лицензией и реальными адресами
            </h2>
          </div>
          <ul className="facts-list">
            <li className="reveal">
              <strong>Лицензия</strong>
              <span>Образовательная лицензия {contacts.license}</span>
            </li>
            <li className="reveal">
              <strong>Адрес</strong>
              <span>{contacts.address}, филиалы в районах города</span>
            </li>
            <li className="reveal">
              <strong>Куратор группы</strong>
              <span>Следит за динамикой обучения и даёт обратную связь родителям</span>
            </li>
            <li className="reveal">
              <strong>Отзывы</strong>
              <span>
                Отзывы учеников и родителей —{' '}
                <a href={contacts.reviews} target="_blank" rel="noreferrer">
                  на сайте наит.рф
                </a>
              </span>
            </li>
          </ul>
          <div className="facts-partners reveal">
            <p>Наши выпускники уже работают в компаниях</p>
            <div className="facts-logos">
              {partnerLogos.map((p) => (
                <img key={p.name} src={p.logo} alt={p.name} loading="lazy" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="home-cta container" aria-labelledby="cta-title">
        <div className="home-cta-box on-dark reveal">
          <h2 className="home-title" id="cta-title">
            Поможем выбрать программу под интересы и возраст
          </h2>
          <p className="home-cta-text">
            Пройдите короткий тест или позвоните в академию — подберём факультет и группу вместе.
          </p>
          <div className="home-cta-actions">
            <button type="button" className="btn btn-lime" onClick={onOpenQuiz}>
              Подобрать программу <ArrowRight />
            </button>
            <button type="button" className="btn btn-outline-light" onClick={onOpenContact}>
              Связаться с академией
            </button>
          </div>
        </div>
      </section>

      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
