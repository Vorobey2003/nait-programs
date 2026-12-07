import { ArrowRight } from 'lucide-react';
import type { Program } from '../data/programs';
import { facultyById } from '../data/programs';
import './ProgramGrid.css';

interface ProgramGridProps {
  programs: Program[];
  isFiltered: boolean;
  showAllLink: boolean;
}

export function ProgramGrid({ programs, isFiltered, showAllLink }: ProgramGridProps) {
  return (
    <section className="grid-section container" aria-labelledby="grid-title">
      <div className="grid-header reveal">
        <h2 className="grid-title" id="grid-title">
          {isFiltered ? 'Все программы' : 'Популярные программы'}
        </h2>
        {showAllLink ? (
          <a className="grid-all-link" href="#/programs?all=1">
            Смотреть все программы <ArrowRight size={16} />
          </a>
        ) : (
          <a className="grid-all-link" href="#/programs">
            Показать популярные <ArrowRight size={16} />
          </a>
        )}
      </div>
      {programs.length === 0 ? (
        <p className="grid-empty">
          По вашему запросу ничего не найдено. Попробуйте выбрать другой факультет или{' '}
          <a href="#/programs">смотреть все программы</a>.
        </p>
      ) : (
        <ul className="grid-list">
          {programs.map((program) => (
            <li key={program.id} className="reveal">
              <ProgramCard program={program} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const faculty = facultyById[program.faculty];
  return (
    <article className="card">
      <a className="card-link" href={`#/program/${program.id}`} aria-label={program.title}>
        <img className="card-image" src={program.image} alt="" loading="lazy" />
        <div className="card-overlay" aria-hidden="true" />
        <div className="card-accent" aria-hidden="true" style={{ background: faculty.accent }} />
        <div className="card-chips">
          <span className="card-chip card-chip-category">{faculty.chip}</span>
          <span className="card-chip card-chip-format">{faculty.age}</span>
        </div>
        <div className="card-body">
          <h3 className="card-title">{program.title}</h3>
          <p className="card-description">{program.description}</p>
          <span className="card-button" aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </div>
      </a>
    </article>
  );
}
