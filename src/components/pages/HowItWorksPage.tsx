import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import './pages.css';

const stages = [
  {
    title: 'Учись',
    text: 'Программы и наставники. Темы связаны с проверяемыми навыками, а преподаватель фиксирует результат практической работы, а не факт присутствия.',
  },
  {
    title: 'Доказывай',
    text: 'Подтверждённые навыки. Каждый освоенный навык проверяется на практике и попадает в историю обучения ребёнка.',
  },
  {
    title: 'Создавай',
    text: 'Проекты и портфолио. Ученик применяет знания, показывает работу и объясняет решения. Портфолио растёт вместе с ним.',
  },
  {
    title: 'Развивайся',
    text: 'Профессиональные пробы. По готовности — цели на следующий год, выбор специализации и первые шаги к профессии.',
  },
];

export function HowItWorksPage() {
  useReveal();
  return (
    <main>
      <div className="page-head container">
        <p className="page-overtitle">Как устроено обучение</p>
        <h1 className="page-title">Не курсы. Траектория</h1>
        <p className="page-text">
          От первого интереса к технологиям — до подтверждённого опыта. Модель обучения НАИТ
          последовательно ведёт ученика через четыре стадии.
        </p>
      </div>

      <section className="page-section container" aria-labelledby="stages-title">
        <h2 className="page-subtitle reveal" id="stages-title">
          Четыре стадии пути
        </h2>
        <ol className="stages-list">
          {stages.map((s, i) => (
            <li key={s.title} className="reveal">
              <span className="admission-number">{i + 1}</span>
              <div>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="page-section container" aria-labelledby="parents-title">
        <div className="page-visual reveal">
          <img
            src={import.meta.env.BASE_URL + 'images/concept-study.webp'}
            alt="Ученик работает за ноутбуком в учебном пространстве — визуальный концепт обучения"
            loading="lazy"
          />
        </div>
        <h2 className="page-subtitle reveal" id="parents-title">
          Что видят родители
        </h2>
        <ul className="approach-list">
          <li className="reveal">
            <strong>Подтверждённый результат</strong>
            <span>Не оценки ради оценок, а проверяемая история развития ученика.</span>
          </li>
          <li className="reveal">
            <strong>Обратная связь куратора</strong>
            <span>Куратор группы регулярно рассказывает родителям о динамике обучения.</span>
          </li>
          <li className="reveal">
            <strong>Живые работы</strong>
            <span>Сайты, игры, приложения и 3D-сцены, которые ребёнок показывает на защитах.</span>
          </li>
        </ul>
        <div className="reveal" style={{ marginTop: 32 }}>
          <a className="btn btn-lime" href="#/programs">
            Смотреть программы <ArrowRight />
          </a>
        </div>
      </section>
    </main>
  );
}
