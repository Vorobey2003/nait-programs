import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
import { contacts } from '../../data/programs';
import './pages.css';

const gallery = [
  { src: 'images/class-10.webp', alt: 'Занятие в компьютерном классе НАИТ' },
  { src: 'images/class-14.webp', alt: 'Преподаватель помогает ученице за компьютером' },
  { src: 'images/hero-class.webp', alt: 'Ученик НАИТ в наушниках за занятием' },
  { src: 'images/class-11.webp', alt: 'Ученики поднимают руки на занятии' },
  { src: 'images/class-12.webp', alt: 'Двое учеников работают за ноутбуками' },
  { src: 'images/class-1.webp', alt: 'Группа учеников за компьютерами' },
];

export function LifePage() {
  useReveal();
  return (
    <main>
      <div className="page-head container">
        <p className="page-overtitle">Студенческая жизнь</p>
        <h1 className="page-title">Занятия, проекты и общение</h1>
        <p className="page-text">
          Учебный год в НАИТ — это регулярные занятия в небольших группах, командные проекты и
          защиты работ, на которых ребята показывают результат родителям. Актуальные события и
          новости групп мы публикуем в соцсетях академии.
        </p>
      </div>

      <section className="page-section container" aria-labelledby="gallery-title">
        <h2 className="page-subtitle reveal" id="gallery-title">
          Как проходят занятия
        </h2>
        <div className="space-gallery reveal">
          {gallery.map((img) => (
            <img key={img.src} src={import.meta.env.BASE_URL + img.src} alt={img.alt} loading="lazy" />
          ))}
        </div>
      </section>

      <section className="page-section container" aria-labelledby="community-title">
        <h2 className="page-subtitle reveal" id="community-title">
          Сообщество академии
        </h2>
        <ul className="approach-list">
          <li className="reveal">
            <strong>Telegram-канал</strong>
            <span>
              Новости групп, события и работы учеников —{' '}
              <a href={contacts.telegram} target="_blank" rel="noreferrer">
                t.me/nait_nsk
              </a>
            </span>
          </li>
          <li className="reveal">
            <strong>Сообщество ВКонтакте</strong>
            <span>
              Фото, видео и анонсы мероприятий —{' '}
              <a href={contacts.vk} target="_blank" rel="noreferrer">
                vk.com/nait_nsk
              </a>
            </span>
          </li>
          <li className="reveal">
            <strong>Фотогалерея</strong>
            <span>
              Больше фотографий с занятий —{' '}
              <a href={contacts.gallery} target="_blank" rel="noreferrer">
                на наит.рф
              </a>
            </span>
          </li>
        </ul>
        <div className="reveal" style={{ marginTop: 32 }}>
          <a className="btn btn-lime" href="#/programs">
            Выбрать программу <ArrowRight />
          </a>
        </div>
      </section>
    </main>
  );
}
