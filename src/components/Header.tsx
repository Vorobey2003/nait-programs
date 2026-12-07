import { useEffect, useState } from 'react';
import { Menu, Phone, Search, X } from 'lucide-react';
import { contacts } from '../data/programs';
import './Header.css';

interface HeaderProps {
  path: string;
  onOpenSearch: () => void;
}

const navItems = [
  { label: 'Об академии', href: '#/about', route: '/about' },
  { label: 'Программы', href: '#/programs', route: '/programs' },
  { label: 'Поступление', href: '#/admission', route: '/admission' },
  { label: 'Студенческая жизнь', href: '#/life', route: '/life' },
  { label: 'Проекты', href: '#/projects', route: '/projects' },
];

export function Header({ path, onOpenSearch }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  const isActive = (route: string) =>
    route === '/programs'
      ? path === '/programs' || path.startsWith('/program')
      : path === route;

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
          {navItems.map((item) => {
            const active = isActive(item.route);
            return (
              <a
                key={item.label}
                href={item.href}
                className={active ? 'header-link is-active' : 'header-link'}
                aria-current={active ? 'page' : undefined}
              >
                {item.label}
              </a>
            );
          })}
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
          <a className="header-phone" href={contacts.phoneHrefs[0]}>
            <Phone size={15} aria-hidden="true" />
            {contacts.phones[0]}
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
        <div className="header-mobile" role="dialog" aria-modal="true" aria-label="Меню">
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
                className={
                  isActive(item.route)
                    ? 'header-mobile-link is-active'
                    : 'header-mobile-link'
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a className="header-mobile-link" href={contacts.phoneHrefs[0]}>
              <Phone size={18} aria-hidden="true" /> {contacts.phones[0]}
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
