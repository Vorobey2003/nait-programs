import { useEffect, useRef, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  onOpenSearch: () => void;
}

const navItems = [
  { label: 'Об академии', href: '#/about' },
  { label: 'Программы', href: '#/', active: true },
  { label: 'Поступление', href: '#/admission' },
  { label: 'Студенческая жизнь', href: '#/life' },
  { label: 'Проекты', href: '#/projects' },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header-inner container">
        <a className="header-brand" href="#/" aria-label="наит — на главную">
          <span className="header-logo">наит.</span>
          <span className="header-divider" aria-hidden="true" />
          <span className="header-brand-text">
            Новосибирская академия
            <br />
            информационных технологий
          </span>
        </a>

        <nav className="header-nav" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.active ? 'header-link is-active' : 'header-link'}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            onClick={onOpenSearch}
            aria-label="Поиск по каталогу"
          >
            <Search size={20} />
          </button>
          <a className="header-cabinet" href="#/account">
            Личный кабинет
          </a>
          <button
            type="button"
            className="header-icon-btn header-burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="header-mobile" role="dialog" aria-modal="true" aria-label="Меню" ref={menuRef}>
          <div className="header-mobile-top">
            <span className="header-logo">наит.</span>
            <button
              type="button"
              className="header-icon-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Закрыть меню"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="header-mobile-nav" aria-label="Мобильная навигация">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={item.active ? 'header-mobile-link is-active' : 'header-mobile-link'}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/account"
              className="header-mobile-link header-mobile-cabinet"
              onClick={() => setMenuOpen(false)}
            >
              Личный кабинет
            </a>
            <button
              type="button"
              className="header-mobile-link header-mobile-search"
              onClick={() => {
                setMenuOpen(false);
                onOpenSearch();
              }}
            >
              <Search size={18} /> Поиск по каталогу
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
