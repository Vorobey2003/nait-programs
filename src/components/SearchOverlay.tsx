import { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { facultyById, programs, topicById } from '../data/programs';
import { useModal } from '../hooks/useModal';
import './SearchOverlay.css';

interface SearchOverlayProps {
  onClose: () => void;
}

const normalize = (value: string) => value.trim().toLowerCase().replaceAll('ё', 'е');

export function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    const q = normalize(query);
    if (!q) return [];
    return programs
      .filter(
        (p) =>
          normalize(p.title).includes(q) ||
          normalize(p.description).includes(q) ||
          normalize(facultyById[p.faculty].title).includes(q) ||
          p.topics.some((id) => normalize(topicById[id].title).includes(q)),
      )
      .slice(0, 8);
  }, [query]);

  useModal(panelRef, onClose);

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Поиск по каталогу">
      <div className="search-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="search-panel" ref={panelRef}>
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <input
            data-initial-focus
            type="search"
            placeholder="Найти программу, факультет…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск по каталогу"
          />
          <button type="button" className="search-close" onClick={onClose} aria-label="Закрыть поиск">
            <X size={20} />
          </button>
        </div>
        <div className="search-results" role="region" aria-label="Результаты поиска">
          {query.trim() !== '' && results.length === 0 && (
            <p className="search-empty">Ничего не найдено. Попробуйте другой запрос.</p>
          )}
          {results.map((p) => (
            <a key={p.id} className="search-result" href={`#/program/${p.id}`} onClick={onClose}>
              <span className="search-result-chip">{facultyById[p.faculty].chip}</span>
              <span className="search-result-title">{p.title}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
