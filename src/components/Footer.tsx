import { contacts } from '../data/programs';
import './Footer.css';

const copyrightYear = new Date().getFullYear();

const docLinks = [
  { label: 'Сведения об организации', href: contacts.orgInfo },
  { label: 'Политика конфиденциальности', href: contacts.privacy },
  { label: 'Отзывы на наит.рф', href: contacts.reviews },
  { label: 'Фотогалерея', href: contacts.gallery },
];

export function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="footer-inner container">
        <div className="footer-brand">
          <span className="footer-logo">наит.</span>
          <p className="footer-tagline">
            Новосибирская академия информационных технологий. Обучение ребят 7–17 лет
            программированию, дизайну и новейшим технологиям.
          </p>
          <p className="footer-license">Лицензия {contacts.license}</p>
        </div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          <span className="footer-label">Сайт</span>
          <a href="#/about">Об академии</a>
          <a href="#/teachers">Преподаватели</a>
          <a href="#/programs">Программы</a>
          <a href="#/admission">Поступление</a>
          <a href="#/life">Студенческая жизнь</a>
          <a href="#/projects">Проекты</a>
          <a href="#/how-it-works">Как устроено обучение</a>
        </nav>
        <div className="footer-contacts">
          <span className="footer-label">Контакты</span>
          {contacts.phones.map((phone, i) => (
            <a key={phone} href={contacts.phoneHrefs[i]}>
              {phone}
            </a>
          ))}
          <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
          <span>{contacts.address}</span>
          <span>{contacts.hours.join(' · ')}</span>
        </div>
        <div className="footer-docs">
          <span className="footer-label">Соцсети и документы</span>
          <a href={contacts.telegram} target="_blank" rel="noreferrer">
            Telegram — t.me/nait_nsk
          </a>
          <a href={contacts.vk} target="_blank" rel="noreferrer">
            ВКонтакте — vk.com/nait_nsk
          </a>
          {docLinks.map((d) => (
            <a key={d.href} href={d.href} target="_blank" rel="noreferrer">
              {d.label}
            </a>
          ))}
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© {copyrightYear} наит. Все права защищены.</span>
        <a href={contacts.site} target="_blank" rel="noreferrer">
          Официальный сайт — наит.рф
        </a>
      </div>
    </footer>
  );
}
