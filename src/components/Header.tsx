import { useCallback, useRef, useState } from 'react';
import { Menu, Phone, Search, X } from 'lucide-react';
import { contacts } from '../data/programs';
import { useModal } from '../hooks/useModal';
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

  const menuRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useModal(menuRef, closeMenu, menuOpen);

  const isActive = (route: string) =>
    route === '/programs'
      ? path === '/programs' || path.startsWith('/program/') || path.startsWith('/faculty/')
      : path === route || (route === '/about' && (path === '/teachers' || path.startsWith('/teacher/')));

  return (
    <header className="header">
      <div className="header-inner container">
        <a className="header-brand" href="#/" aria-label="наит — на главную">
          <span className="header-logo">наит<span>.</span></span>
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
            {contacts.phones[0]}
          </a>
          <button
            type="button"
            className="header-icon-btn header-burger"
            onClick={() => setMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-menu" : undefined}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div ref={menuRef} id="mobile-menu" className="header-mobile" role="dialog" aria-modal="true" aria-label="Меню">
          <div className="header-mobile-top">
            <span className="header-logo">наит<span>.</span></span>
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
                aria-current={isActive(item.route) ? "page" : undefined}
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
