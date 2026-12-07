import { ArrowRight, BookOpen, Layers, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { faculties, programs } from '../data/programs';
import { useHeroMotion } from '../hooks/useHeroMotion';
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
  const scene = useHeroMotion(isHome);
  const title: ReactNode = isHome
    ? <>
        <span className="campaign-line"><span>Учись.</span></span>{' '}
        <span className="campaign-line"><span>Создавай.</span></span>{' '}
        <span className="campaign-line"><span>Меняй мир<span className="hero-dot">.</span></span></span>
      </>
    : <>Образовательные<br />программы<br />наит<span className="hero-dot">.</span></>;

  return (
    <section className={`campaign campaign--${variant} on-dark`} ref={scene}>
      <div className="campaign-art" aria-hidden="true">
        <div className="campaign-photo-plane">
          <img
            className="campaign-photo"
            src={import.meta.env.BASE_URL + `images/campaign-${variant}.webp`}
            alt=""
            fetchPriority="high"
            width="1600"
            height="900"
          />
          {isHome && <div className="campaign-light" />}
        </div>
      </div>
      <div className="container campaign-inner">
        <div className="campaign-copy">
          <p className="campaign-label">{isHome ? 'Академия технологий · Новосибирск' : 'Каталог программ'}</p>
          <h1 className="campaign-title">{title}</h1>
          <p className="campaign-description">
            {isHome
              ? 'Программирование, дизайн и 3D для ребят 7–17 лет. От первых занятий до собственных проектов.'
              : 'Программирование, дизайн и 3D для ребят 7–17 лет. Найдите программу по интересам и уровню подготовки.'}
          </p>
          <div className="campaign-actions">
            <button className="btn btn-lime" type="button" onClick={onOpenQuiz}>
              Подобрать программу <ArrowRight />
            </button>
            <a className="btn btn-outline-light" href={isHome ? '#/programs?all=1' : '#/how-it-works'}>
              {isHome ? 'Смотреть каталог' : 'Как устроено обучение'}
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
