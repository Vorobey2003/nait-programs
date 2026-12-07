import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { categoryById, programs } from '../data/programs';
import './SearchOverlay.css';

interface SearchOverlayProps {
  onClose: () => void;
}

export function SearchOverlay({ onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return programs
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          categoryById[p.category].title.toLowerCase().includes(q),
      )
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Поиск по каталогу">
      <div className="search-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="search-panel">
        <div className="search-field">
          <Search size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            placeholder="Найти программу, направление…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Поиск по каталогу"
          />
          <button type="button" className="search-close" onClick={onClose} aria-label="Закрыть поиск">
            <X size={20} />
          </button>
        </div>
        <div className="search-results" role="listbox" aria-label="Результаты поиска">
          {query.trim() !== '' && results.length === 0 && (
            <p className="search-empty">Ничего не найдено. Попробуйте другой запрос.</p>
          )}
          {results.map((p) => (
            <a
              key={p.id}
              className="search-result"
              href={`#/program/${p.id}`}
              onClick={onClose}
            >
              <span className="search-result-chip">{categoryById[p.category].title}</span>
              <span className="search-result-title">{p.title}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
