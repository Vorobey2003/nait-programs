import { useState } from 'react';
import { ProgramFilters } from './ProgramFilters';
import { ProgramGrid } from './ProgramGrid';
import { CareerQuizBanner } from './CareerQuizBanner';
import { useReveal } from '../hooks/useReveal';
import type { FacultyId } from '../data/programs';
import { programs } from '../data/programs';
import './CatalogPage.css';

interface CatalogPageProps {
  onOpenQuiz: () => void;
}

export function CatalogPage({ onOpenQuiz }: CatalogPageProps) {
  const [active, setActive] = useState<FacultyId | 'all'>('all');

  const counts = {
    all: programs.length,
    prep: programs.filter((p) => p.faculty === 'prep').length,
    tech: programs.filter((p) => p.faculty === 'tech').length,
    graph: programs.filter((p) => p.faculty === 'graph').length,
  };

  const visible = active === 'all' ? programs : programs.filter((p) => p.faculty === active);

  useReveal([active]);

  return (
    <main>
      <div className="catalog-head container">
        <p className="catalog-overtitle">Каталог программ</p>
        <h1 className="catalog-title">Программы по факультетам и возрасту</h1>
        <p className="catalog-text">
          Все программы — очные, в группах 6–12 учеников. Выберите факультет или найдите направление
          через поиск.
        </p>
      </div>
      <ProgramFilters active={active} counts={counts} onChange={setActive} />
      <ProgramGrid programs={visible} isFiltered={active !== 'all'} />
      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
