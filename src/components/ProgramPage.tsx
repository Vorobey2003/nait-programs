import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { facultyById, facultyHref, programs, topicById } from '../data/programs';
import { programCover, programNotes } from '../data/programPresentation';
import './ProgramPage.css';

interface ProgramPageProps {
  id: string;
  onOpenContact: () => void;
}

export function ProgramPage({ id, onOpenContact }: ProgramPageProps) {
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <main className="container page-head">
        <a className="program-back" href="#/programs?all=1"><ArrowLeft size={16} /> Каталог программ</a>
        <h1 className="page-title">Программа не найдена</h1>
        <p className="page-text">Проверьте ссылку или вернитесь в каталог.</p>
      </main>
    );
  }

  const faculty = facultyById[program.faculty];
  const notes = programNotes[program.id];
  const related = programs.filter((p) => p.faculty === program.faculty && p.id !== program.id).slice(0, 3);

  return (
    <main>
      <section className="program-hero on-dark">
        <div className="container program-hero-layout">
          <div className="studio-enter">
            <a className="program-back" href={`#/programs?f=${faculty.id}`}>
              <ArrowLeft size={16} /> Каталог программ
            </a>
            <p className="program-eyebrow studio-label"><a href={facultyHref(faculty)}>{faculty.title}</a> · {faculty.age}</p>
            <h1 className="program-title">{program.title}</h1>
            <p className="program-description">{program.description}</p>
            <button type="button" className="btn btn-lime" onClick={onOpenContact}>Узнать о наборе <ArrowRight /></button>
          </div>
          <div className={`program-art program-art--${faculty.id}`}>
            <img className="program-cover" src={programCover(program)} alt="" />
          </div>
        </div>
      </section>

      <div className="container program-body">
        <section aria-labelledby="details-title">
          <h2 className="page-subtitle" id="details-title">О программе</h2>
          {notes && <p className="program-details-text">{notes.text}</p>}
          <p className="program-details-text">
            {program.entry ? 'Подходит для знакомства с направлением.' : 'Если у ученика уже есть опыт, уточните подходящий уровень в приёмной комиссии.'}
          </p>
          <ul className="program-topics" aria-label="Темы программы">
            {program.topics.map((topic) => <li key={topic}>{topicById[topic].title}</li>)}
          </ul>
          {notes && <a className="home-link" href={notes.url}>Подробнее на сайте академии <ArrowUpRight size={17} /></a>}
        </section>

        <aside className="program-info">
          <h2>Условия факультета</h2>
          <dl>
            <div><dt>Возраст</dt><dd>{faculty.age}</dd></div>
            <div><dt>Размер группы</dt><dd>{faculty.groupSize}</dd></div>
            <div><dt>Нагрузка</dt><dd>{faculty.intensity}</dd></div>
            <div><dt>Траектория</dt><dd>{faculty.duration}</dd></div>
            <div><dt>Помесячная оплата</dt><dd>{faculty.priceMonthly}</dd></div>
          </dl>
          <a className="home-link" href="#/admission">Условия поступления <ArrowRight size={17} /></a>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container program-related" aria-labelledby="related-title">
          <h2 className="page-subtitle" id="related-title">Ещё на факультете</h2>
          <ul className="program-related-list">
            {related.map((item) => (
              <li key={item.id}>
                <a href={`#/program/${item.id}`}>
                  <img src={item.image} alt="" loading="lazy" />
                  <span>{item.title}</span>
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
