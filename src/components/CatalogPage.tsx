import { ArrowUpRight } from 'lucide-react';
import { Hero } from './Hero';
import { ProgramFilters } from './ProgramFilters';
import { ProgramGrid } from './ProgramGrid';
import { CareerQuizBanner } from './CareerQuizBanner';
import { faculties, facultyHref, programs } from '../data/programs';
import type { FacultyId } from '../data/programs';

interface CatalogPageProps {
  hash: string;
  onOpenQuiz: () => void;
}

const featuredIds = ['tech-code', 'tech-ai', 'graph-design'];
const featured = featuredIds.flatMap((id) => programs.find((program) => program.id === id) ?? []);
const counts = {
  all: programs.length,
  prep: programs.filter((p) => p.faculty === 'prep').length,
  tech: programs.filter((p) => p.faculty === 'tech').length,
  graph: programs.filter((p) => p.faculty === 'graph').length,
};

export function CatalogPage({ hash, onOpenQuiz }: CatalogPageProps) {
  const query = new URLSearchParams(hash.split('?')[1]);
  const faculty = faculties.find((item) => item.id === query.get('f'));
  const active = faculty?.id ?? (query.get('all') === '1' ? 'all' : undefined);
  const visible = faculty
    ? programs.filter((program) => program.faculty === faculty.id)
    : active === 'all' ? programs : featured;

  const onChange = (next: FacultyId | 'all') => {
    window.location.hash = next === 'all' ? '#/programs?all=1' : `#/programs?f=${next}`;
  };

  return (
    <main>
      <Hero variant="catalog" onOpenQuiz={onOpenQuiz} />
      <ProgramFilters active={active} counts={counts} onChange={onChange} />
      {faculty && <div className="container"><div className="catalog-faculty-teaser">
        <p>Учебный план, условия и примеры работ факультета</p>
        <a className="home-link" href={facultyHref(faculty)}>О факультете <ArrowUpRight size={17} /></a>
      </div></div>}
      <ProgramGrid
        programs={visible}
        title={faculty?.title ?? (active === 'all' ? 'Все программы' : <>Избранные<br />программы</>)}
        showAllLink={!active}
      />
      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
