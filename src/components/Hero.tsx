import { ArrowRight, BookOpen, Layers, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { faculties, programs } from '../data/programs';
import './Hero.css';

interface HeroProps {
  variant: 'home' | 'catalog';
  onOpenQuiz: () => void;
}

const facts = [
  { icon: Layers, value: faculties.length, label: 'факультета' },
  { icon: BookOpen, value: programs.length, label: 'программ в каталоге' },
  { icon: Users, value: '6–12', label: 'учеников в группе' },
];

export function Hero({ variant, onOpenQuiz }: HeroProps) {
  const isHome = variant === 'home';
  const title: ReactNode = isHome
    ? <>Учись.<br />Создавай.<br />Меняй мир.</>
    : <>Образовательные<br />программы<br />наит<span className="hero-dot">.</span></>;

  return (
    <section className={`campaign campaign--${variant} on-dark`}>
      <div className="campaign-art" aria-hidden="true">
        <img
          className="campaign-photo"
          src={import.meta.env.BASE_URL + `images/campaign-${variant}.webp`}
          alt=""
          fetchPriority="high"
          width="1600"
          height="900"
        />
      </div>
      <div className="container campaign-inner">
        <div className="campaign-copy">
          {!isHome && <p className="campaign-label">Каталог программ</p>}
          <h1 className="campaign-title">{title}</h1>
          <p className="campaign-description">
            {isHome
              ? 'Академия технологий в Новосибирске для ребят 7–17 лет. От первых шагов в программировании, дизайне и 3D до собственных проектов и портфолио.'
              : 'Программирование, дизайн и 3D для ребят 7–17 лет. Найдите программу по интересам и уровню подготовки.'}
          </p>
          <div className="campaign-actions">
            {isHome ? (
              <a className="btn btn-lime" href="#/programs">Выбрать программу <ArrowRight /></a>
            ) : (
              <button className="btn btn-lime" type="button" onClick={onOpenQuiz}>
                Подобрать программу <ArrowRight />
              </button>
            )}
            <a className="btn btn-outline-light" href={isHome ? '#/about' : '#/how-it-works'}>
              {isHome ? 'Об академии' : 'Как устроено обучение'}
            </a>
          </div>
          <ul className="campaign-facts" aria-label="Академия в цифрах">
            {facts.map(({ icon: Icon, value, label }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                <div><strong>{value}</strong><span>{label}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
