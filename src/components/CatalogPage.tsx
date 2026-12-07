import { GraduationCap, Layers, Users } from 'lucide-react';
import { ProgramFilters } from './ProgramFilters';
import { ProgramGrid } from './ProgramGrid';
import { CareerQuizBanner } from './CareerQuizBanner';
import { useReveal } from '../hooks/useReveal';
import type { FacultyId } from '../data/programs';
import { programs } from '../data/programs';
import './CatalogPage.css';

interface CatalogPageProps {
  hash: string;
  onOpenQuiz: () => void;
}

function parseState(hash: string): { active: FacultyId | 'all'; showAll: boolean } {
  const facultyMatch = hash.match(/[?&]f=(prep|tech|graph)/);
  return {
    active: (facultyMatch?.[1] as FacultyId) ?? 'all',
    showAll: /[?&]all=1/.test(hash),
  };
}

export function CatalogPage({ hash, onOpenQuiz }: CatalogPageProps) {
  const { active, showAll } = parseState(hash);

  const counts = {
    all: programs.length,
    prep: programs.filter((p) => p.faculty === 'prep').length,
    tech: programs.filter((p) => p.faculty === 'tech').length,
    graph: programs.filter((p) => p.faculty === 'graph').length,
  };

  const onChange = (next: FacultyId | 'all') => {
    window.location.hash = next === 'all' ? '#/programs' : `#/programs?f=${next}`;
  };

  const visible =
    active !== 'all'
      ? programs.filter((p) => p.faculty === active)
      : showAll
        ? programs
        : programs.filter((p) => p.popular);

  useReveal([active, showAll]);

  return (
    <main>
      <section className="catalog-hero on-dark">
        <div className="catalog-hero-inner container">
          <div className="catalog-hero-content">
            <p className="catalog-overtitle">Каталог программ</p>
            <h1 className="catalog-title">
              Образовательные программы наит<span className="hero-dot">.</span>
            </h1>
            <p className="catalog-text">
              Программирование, дизайн и 3D для ребят 7–17 лет. Все программы — очные, в группах
              6–12 учеников, с практикой и проектами на каждом факультете.
            </p>
            <dl className="hero-stats catalog-hero-stats">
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
          <div className="catalog-hero-visual" aria-hidden="true">
            <svg className="catalog-hero-geometry" viewBox="0 0 700 520" fill="none">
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
              className="catalog-hero-photo"
              src={import.meta.env.BASE_URL + 'images/concept-catalog.webp'}
              alt=""
              width="760"
              height="520"
            />
          </div>
        </div>
      </section>

      <ProgramFilters active={active} counts={counts} onChange={onChange} />
      <ProgramGrid
        programs={visible}
        isFiltered={active !== 'all' || showAll}
        showAllLink={active === 'all' && !showAll}
      />
      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
