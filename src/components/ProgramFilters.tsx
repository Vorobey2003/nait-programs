import { Cpu, GraduationCap, Palette } from 'lucide-react';
import type { FacultyId } from '../data/programs';
import { faculties } from '../data/programs';
import './ProgramFilters.css';

const icons: Record<FacultyId, typeof Cpu> = {
  prep: GraduationCap,
  tech: Cpu,
  graph: Palette,
};

interface ProgramFiltersProps {
  active: FacultyId | 'all' | undefined;
  counts: Record<FacultyId | 'all', number>;
  onChange: (next: FacultyId | 'all') => void;
}

export function ProgramFilters({ active, counts, onChange }: ProgramFiltersProps) {
  return (
    <div className="filters container" role="group" aria-label="Фильтры по факультетам">
      <button
        type="button"
        className={active === 'all' ? 'filter-chip is-active' : 'filter-chip'}
        onClick={() => onChange('all')}
        aria-pressed={active === 'all'}
      >
        Все программы <span className="filter-count">{counts.all}</span>
      </button>
      {faculties.map((faculty) => {
        const Icon = icons[faculty.id];
        const isActive = active === faculty.id;
        return (
          <button
            key={faculty.id}
            type="button"
            className={isActive ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => onChange(faculty.id)}
            aria-pressed={isActive}
          >
            <Icon size={18} aria-hidden="true" />
            {faculty.chip} · {faculty.age}{' '}
            <span className="filter-count">{counts[faculty.id]}</span>
          </button>
        );
      })}
    </div>
  );
}
