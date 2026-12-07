import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Faculty } from '../../data/programs';
import { faculties, facultyHref, programs } from '../../data/programs';
import { facultyPresentation } from '../../data/facultyPresentation';
import { ProgramGrid } from '../ProgramGrid';
import './pages.css';
import './FacultyPage.css';

interface FacultyPageProps {
  faculty: Faculty;
  onOpenQuiz: () => void;
  onOpenContact: () => void;
}

export function FacultyPage({ faculty, onOpenQuiz, onOpenContact }: FacultyPageProps) {
  const { pitch, intro, image, source, stages, projects } = facultyPresentation[faculty.id];
  const modules = programs.filter((program) => program.faculty === faculty.id);

  return (
    <main className={`faculty-page faculty-page--${faculty.id}`}>
      <section className="faculty-hero">
        <div className="container faculty-hero-inner">
          <div className="faculty-hero-copy studio-enter">
            <a className="faculty-back" href="#/programs"><ArrowLeft size={17} /> Каталог программ</a>
            <p className="faculty-brand">наит. <span lang="en">{faculty.brandName}</span></p>
            <h1>{faculty.title}</h1>
            <p className="faculty-pitch">{pitch}</p>
            <p className="faculty-intro">{intro}</p>
            <button type="button" className="btn faculty-quiz-btn" onClick={onOpenQuiz}>Подобрать программу <ArrowRight /></button>
          </div>
          <figure className="faculty-hero-image">
            <img src={import.meta.env.BASE_URL + 'images/' + image} alt="" fetchPriority="high" />
          </figure>
        </div>
      </section>

      <section className="container page-section faculty-plan" aria-labelledby="faculty-plan-title">
        <div className="faculty-section-head">
          <h2 className="page-subtitle" id="faculty-plan-title">Как устроено обучение.</h2>
          <a className="home-link" href={source}>Учебный план НАИТ <ArrowUpRight size={17} /></a>
        </div>
        <ol className="faculty-stages">
          {stages.map(({ when, title, text }) => (
            <li key={when}><p>{when}</p><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ol>
      </section>

      <section className="container" aria-labelledby="faculty-projects-title">
        <div className="faculty-projects on-dark">
          <h2 className="page-subtitle" id="faculty-projects-title">Что можно создать.</h2>
          <p>Примеры задач для знакомства с направлениями.</p>
          <ul>
            {projects.map(({ title, text, program }) => (
              <li key={program}>
                <a href={`#/program/${program}`}><h3>{title}</h3><p>{text}</p><ArrowUpRight aria-hidden="true" /></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProgramGrid programs={modules} title="Программы факультета" showAllLink />

      <section className="container" aria-labelledby="faculty-terms-title">
        <div className="faculty-terms">
          <div>
            <h2 className="page-subtitle" id="faculty-terms-title">Условия обучения.</h2>
            <dl>
              <div><dt>Возраст</dt><dd>{faculty.age}</dd></div>
              <div><dt>Длительность</dt><dd>{faculty.duration}</dd></div>
              <div><dt>Нагрузка</dt><dd>{faculty.intensity}</dd></div>
              <div><dt>В группе</dt><dd>{faculty.groupSize}</dd></div>
              <div><dt>Помесячно</dt><dd>{faculty.priceMonthly}</dd></div>
            </dl>
          </div>
          <div className="faculty-terms-actions">
            <button className="btn faculty-quiz-btn" type="button" onClick={onOpenContact}>Узнать о наборе <ArrowRight /></button>
            <a className="home-link" href="#/admission">Поступление и оплата <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </section>

      <nav className="container faculty-neighbors" aria-label="Другие факультеты">
        {faculties.filter((item) => item.id !== faculty.id).map((item) => (
          <a key={item.id} href={facultyHref(item)}>наит. {item.brandName} <ArrowUpRight size={18} /></a>
        ))}
      </nav>
    </main>
  );
}
