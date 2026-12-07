import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProgramFilters } from './components/ProgramFilters';
import { ProgramGrid } from './components/ProgramGrid';
import { CareerQuizBanner } from './components/CareerQuizBanner';
import { SearchOverlay } from './components/SearchOverlay';
import { QuizModal } from './components/QuizModal';
import { ProgramPage } from './components/ProgramPage';
import { useReveal } from './hooks/useReveal';
import type { CategoryId } from './data/programs';
import { programs } from './data/programs';

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHashRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openQuiz = useCallback(() => setQuizOpen(true), []);
  const closeQuiz = useCallback(() => setQuizOpen(false), []);

  const programMatch = hash.match(/^#\/program\/([\w-]+)/);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hash]);

  return (
    <>
      <Header onOpenSearch={openSearch} />
      {programMatch ? (
        <ProgramPage id={programMatch[1]} onOpenQuiz={openQuiz} />
      ) : (
        <CatalogPage hash={hash} onOpenQuiz={openQuiz} />
      )}
      {searchOpen && <SearchOverlay onClose={closeSearch} />}
      {quizOpen && <QuizModal onClose={closeQuiz} />}
    </>
  );
}

function CatalogPage({ hash, onOpenQuiz }: { hash: string; onOpenQuiz: () => void }) {
  const [active, setActive] = useState<CategoryId | 'all'>('all');

  const counts = {
    all: programs.length,
    dev: programs.filter((p) => p.category === 'dev').length,
    data: programs.filter((p) => p.category === 'data').length,
    design: programs.filter((p) => p.category === 'design').length,
    business: programs.filter((p) => p.category === 'business').length,
    security: programs.filter((p) => p.category === 'security').length,
  };

  const visible = active === 'all' ? programs.filter((p) => p.popular) : programs.filter((p) => p.category === active);
  const showAll = hash === '#/programs';
  const list = showAll ? (active === 'all' ? programs : visible) : visible;

  useReveal([active, showAll]);

  return (
    <main>
      <Hero onPickProgram={onOpenQuiz} />
      <ProgramFilters active={active} counts={counts} onChange={setActive} />
      <ProgramGrid programs={list} isFiltered={showAll || active !== 'all'} />
      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
