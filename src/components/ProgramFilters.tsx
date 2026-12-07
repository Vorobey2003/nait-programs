import { BarChart3, Box, Code2, PenTool, Shield } from 'lucide-react';
import type { CategoryId } from '../data/programs';
import { categories } from '../data/programs';
import './ProgramFilters.css';

const icons: Record<CategoryId, typeof Code2> = {
  dev: Code2,
  data: Box,
  design: PenTool,
  business: BarChart3,
  security: Shield,
};

interface ProgramFiltersProps {
  active: CategoryId | 'all';
  counts: Record<CategoryId | 'all', number>;
  onChange: (next: CategoryId | 'all') => void;
}

export function ProgramFilters({ active, counts, onChange }: ProgramFiltersProps) {
  return (
    <div className="filters container reveal" role="group" aria-label="Фильтры программ">
      <button
        type="button"
        className={active === 'all' ? 'filter-chip is-active' : 'filter-chip'}
        onClick={() => onChange('all')}
        aria-pressed={active === 'all'}
      >
        Все программы <span className="filter-count">{counts.all}</span>
      </button>
      {categories.map((cat) => {
        const Icon = icons[cat.id];
        const isActive = active === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            className={isActive ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => onChange(cat.id)}
            aria-pressed={isActive}
          >
            <Icon size={18} aria-hidden="true" />
            {cat.title} <span className="filter-count">{counts[cat.id]}</span>
          </button>
        );
      })}
    </div>
  );
}
