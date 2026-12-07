import { useReveal } from '../../hooks/useReveal';
import { contacts, teachers } from '../../data/programs';
import './pages.css';

export function AboutPage() {
  useReveal();
  return (
    <main>
      <div className="page-head container">
        <p className="page-overtitle">Об академии</p>
        <h1 className="page-title">Академия, где технологии становятся делом</h1>
        <p className="page-text">
          НАИТ — Новосибирская академия информационных технологий. Мы обучаем ребят 7–17 лет
          программированию, дизайну и новейшим технологиям и верим, что лучший способ учиться —
          через практику. Работаем по образовательной лицензии {contacts.license}.
        </p>
      </div>

      <section className="page-section container" aria-labelledby="approach-title">
        <h2 className="page-subtitle reveal" id="approach-title">
          Как мы учим
        </h2>
        <ul className="approach-list">
          <li className="reveal">
            <strong>Практика на каждом занятии</strong>
            <span>Ученики создают приложения, игры и сайты, а не зубрят теорию.</span>
          </li>
          <li className="reveal">
            <strong>Небольшие группы</strong>
            <span>6–12 учеников — преподаватель видит работу каждого ребёнка.</span>
          </li>
          <li className="reveal">
            <strong>Куратор группы</strong>
            <span>Помогает в адаптации, следит за динамикой и регулярно даёт обратную связь родителям.</span>
          </li>
          <li className="reveal">
            <strong>Живая методическая база</strong>
            <span>Материалы обновляются и дополняются каждый год.</span>
          </li>
        </ul>
      </section>

      <section className="page-section container" aria-labelledby="teachers-title">
        <h2 className="page-subtitle reveal" id="teachers-title">
          Преподаватели
        </h2>
        <p className="page-note reveal">
          Все преподаватели имеют профильное высшее образование, большинство — действующие
          IT-специалисты.
        </p>
        <ul className="teacher-list">
          {teachers.map((t) => (
            <li key={t.name} className="reveal">
              <img src={t.photo} alt={`${t.name}, преподаватель НАИТ`} loading="lazy" />
              <strong>{t.name}</strong>
              <span>{t.quote}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-section container" aria-labelledby="space-title">
        <h2 className="page-subtitle reveal" id="space-title">
          Пространство
        </h2>
        <div className="space-gallery reveal">
          <img
            src={import.meta.env.BASE_URL + 'images/class-10.webp'}
            alt="Компьютерный класс НАИТ во время занятия"
            loading="lazy"
          />
          <img
            src={import.meta.env.BASE_URL + 'images/class-11.webp'}
            alt="Ученики НАИТ поднимают руки на занятии"
            loading="lazy"
          />
          <img
            src={import.meta.env.BASE_URL + 'images/class-12.webp'}
            alt="Двое учеников НАИТ работают за ноутбуками"
            loading="lazy"
          />
        </div>
        <p className="page-note reveal">
          Главный адрес: {contacts.address}. Больше фотографий — в{' '}
          <a href={contacts.gallery} target="_blank" rel="noreferrer">
            фотогалерее на наит.рф
          </a>
          .
        </p>
      </section>
    </main>
  );
}
