import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Home } from './components/Home';
import { CatalogPage } from './components/CatalogPage';
import { ProgramPage } from './components/ProgramPage';
import { TeacherPage, TeachersPage } from './components/pages/TeachersPage';
import { teachers } from './data/teachers';
import { FacultyPage } from './components/pages/FacultyPage';
import { AboutPage } from './components/pages/AboutPage';
import { AdmissionPage } from './components/pages/AdmissionPage';
import { LifePage } from './components/pages/LifePage';
import { ProjectsPage } from './components/pages/ProjectsPage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { QuizModal } from './components/QuizModal';
import { ContactModal } from './components/ContactModal';
import { faculties, facultyHref, programs } from './data/programs';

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
  const [contactOpen, setContactOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openQuiz = useCallback(() => setQuizOpen(true), []);
  const closeQuiz = useCallback(() => setQuizOpen(false), []);
  const openContact = useCallback(() => setContactOpen(true), []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  const path = hash.replace(/^#/, '').split('?')[0] || '/';
  const programMatch = path.match(/^\/program\/([\w-]+)$/);
  const teacherMatch = path.match(/^\/teacher\/([\w-]+)$/);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const titles: Record<string, string> = {
      '/programs': 'Образовательные программы',
      '/about': 'Об академии',
      '/teachers': 'Преподаватели академии',
      '/admission': 'Поступление',
      '/life': 'Студенческая жизнь',
      '/projects': 'Проекты',
      '/how-it-works': 'Как устроено обучение',
    };
    const facultyTitle = faculties.find((item) => facultyHref(item) === '#' + path)?.title;
    const teacherId = path.match(/^\/teacher\/([\w-]+)$/)?.[1];
    const programId = path.match(/^\/program\/([\w-]+)$/)?.[1];
    const title = programId
      ? programs.find((program) => program.id === programId)?.title ?? 'Программа не найдена'
      : teacherId
        ? teachers.find((item) => item.id === teacherId)?.name ?? 'Профиль не найден'
        : facultyTitle ?? titles[path];
    document.title = title ? `${title} — НАИТ` : 'НАИТ — Академия технологий в Новосибирске';
  }, [path]);

  const faculty = faculties.find((item) => facultyHref(item) === '#' + path);
  let page: React.ReactNode;
  if (programMatch) {
    page = <ProgramPage id={programMatch[1]} onOpenContact={openContact} />;
  } else if (teacherMatch) {
    page = <TeacherPage teacher={teachers.find((item) => item.id === teacherMatch[1])} />;
  } else if (faculty) {
    page = <FacultyPage faculty={faculty} onOpenQuiz={openQuiz} onOpenContact={openContact} />;
  } else {
    switch (path) {
      case '/programs':
        page = <CatalogPage hash={hash} onOpenQuiz={openQuiz} />;
        break;
      case '/teachers':
        page = <TeachersPage />;
        break;
      case '/about':
        page = <AboutPage />;
        break;
      case '/admission':
        page = <AdmissionPage onOpenQuiz={openQuiz} onOpenContact={openContact} />;
        break;
      case '/life':
        page = <LifePage />;
        break;
      case '/projects':
        page = <ProjectsPage />;
        break;
      case '/how-it-works':
        page = <HowItWorksPage />;
        break;
      default:
        page = <Home onOpenQuiz={openQuiz} onOpenContact={openContact} />;
    }
  }

  return (
    <>
      <Header path={path} onOpenSearch={openSearch} />
      {page}
      <Footer />
      {searchOpen && <SearchOverlay onClose={closeSearch} />}
      {quizOpen && <QuizModal onClose={closeQuiz} onOpenContact={openContact} preferredFaculty={faculty?.id} />}
      {contactOpen && <ContactModal onClose={closeContact} />}
    </>
  );
}
