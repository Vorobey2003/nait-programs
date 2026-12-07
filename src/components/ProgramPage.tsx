import { ArrowLeft, ArrowRight, Calendar, Clock, Gauge } from 'lucide-react';
import { categoryById, programs } from '../data/programs';
import './ProgramPage.css';

interface ProgramPageProps {
  id: string;
  onOpenQuiz: () => void;
}

export function ProgramPage({ id, onOpenQuiz }: ProgramPageProps) {
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <main className="program-page container">
        <a className="program-back" href="#/">
          <ArrowLeft size={16} /> Каталог программ
        </a>
        <h1 className="program-title">Программа не найдена</h1>
        <p className="program-description">Проверьте ссылку или вернитесь в каталог.</p>
      </main>
    );
  }

  const category = categoryById[program.category];
  const related = programs.filter((p) => p.category === program.category && p.id !== program.id).slice(0, 3);

  return (
    <main className="program-page container">
      <a className="program-back" href="#/">
        <ArrowLeft size={16} /> Каталог программ
      </a>
      <div className="program-hero on-dark reveal in">
        <img className="program-hero-image" src={program.image} alt="" />
        <div className="program-hero-overlay" aria-hidden="true" />
        <div className="program-hero-content">
          <div className="program-chips">
            <span className="card-chip card-chip-category">{category.title}</span>
            <span className="card-chip card-chip-format">{program.format}</span>
          </div>
          <h1 className="program-title">{program.title}</h1>
          <p className="program-description">{program.description}</p>
          <dl className="program-meta">
            <div className="program-meta-item">
              <Calendar size={18} aria-hidden="true" />
              <div>
                <dt>Формат</dt>
                <dd>{program.format}</dd>
              </div>
            </div>
            <div className="program-meta-item">
              <Clock size={18} aria-hidden="true" />
              <div>
                <dt>Длительность</dt>
                <dd>{program.duration}</dd>
              </div>
            </div>
            <div className="program-meta-item">
              <Gauge size={18} aria-hidden="true" />
              <div>
                <dt>Уровень</dt>
                <dd>{program.level}</dd>
              </div>
            </div>
          </dl>
          <button type="button" className="btn btn-lime" onClick={onOpenQuiz}>
            Подобрать программу <ArrowRight />
          </button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="program-related" aria-labelledby="related-title">
          <h2 className="program-related-title" id="related-title">
            Ещё в направлении «{category.title}»
          </h2>
          <ul className="program-related-list">
            {related.map((p) => (
              <li key={p.id}>
                <a className="program-related-card" href={`#/program/${p.id}`}>
                  <img src={p.image} alt="" loading="lazy" />
                  <div>
                    <h3>{p.title}</h3>
                    <p>
                      {p.format} · {p.duration}
                    </p>
                  </div>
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
