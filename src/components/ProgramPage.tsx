import { ArrowLeft, ArrowRight, Clock, GraduationCap, Users, Wallet } from 'lucide-react';
import { facultyById, programs, topicById } from '../data/programs';
import './ProgramPage.css';

interface ProgramPageProps {
  id: string;
  onOpenContact: () => void;
}

export function ProgramPage({ id, onOpenContact }: ProgramPageProps) {
  const program = programs.find((p) => p.id === id);

  if (!program) {
    return (
      <main className="program-page container">
        <a className="program-back" href="#/programs">
          <ArrowLeft size={16} /> Каталог программ
        </a>
        <h1 className="program-title">Программа не найдена</h1>
        <p className="program-description">Проверьте ссылку или вернитесь в каталог.</p>
      </main>
    );
  }

  const faculty = facultyById[program.faculty];
  const related = programs.filter((p) => p.faculty === program.faculty && p.id !== program.id).slice(0, 3);

  return (
    <main className="program-page container">
      <a className="program-back" href="#/programs">
        <ArrowLeft size={16} /> Каталог программ
      </a>
      <div className="program-hero on-dark reveal in">
        <img className="program-hero-image" src={program.image} alt="" />
        <div className="program-hero-overlay" aria-hidden="true" />
        <div className="program-hero-content">
          <div className="program-chips">
            <span className="card-chip card-chip-category">{faculty.chip}</span>
            <span className="card-chip card-chip-format">{faculty.age}</span>
          </div>
          <h1 className="program-title">{program.title}</h1>
          <p className="program-description">{program.description}</p>
          <dl className="program-meta">
            <div className="program-meta-item">
              <Users size={18} aria-hidden="true" />
              <div>
                <dt>Формат</dt>
                <dd>Очно · {faculty.groupSize}</dd>
              </div>
            </div>
            <div className="program-meta-item">
              <Clock size={18} aria-hidden="true" />
              <div>
                <dt>Длительность</dt>
                <dd>{faculty.duration} · {faculty.intensity}</dd>
              </div>
            </div>
            <div className="program-meta-item">
              <GraduationCap size={18} aria-hidden="true" />
              <div>
                <dt>Практика</dt>
                <dd>{faculty.projects}</dd>
              </div>
            </div>
            <div className="program-meta-item">
              <Wallet size={18} aria-hidden="true" />
              <div>
                <dt>Стоимость</dt>
                <dd>{faculty.priceMonthly}</dd>
              </div>
            </div>
          </dl>
          <button type="button" className="btn btn-lime program-cta" onClick={onOpenContact}>
            Записать ребёнка <ArrowRight />
          </button>
        </div>
      </div>

      <section className="program-details" aria-labelledby="details-title">
        <div className="program-details-grid">
          <div>
            <h2 className="program-details-title" id="details-title">
              Что входит в программу
            </h2>
            <p className="program-details-text">{faculty.description}</p>
            <div className="program-topics">
              {program.topics.map((t) => (
                <span key={t} className="program-topic-chip">
                  {topicById[t].title}
                </span>
              ))}
            </div>
          </div>
          <div className="program-price-box">
            <h3>Стоимость факультета</h3>
            <ul>
              <li>
                <span>Помесячная оплата</span>
                <strong>{faculty.priceMonthly}</strong>
              </li>
              {faculty.priceYear && (
                <li>
                  <span>При оплате за год</span>
                  <strong>{faculty.priceYear}</strong>
                </li>
              )}
            </ul>
            <p className="program-price-note">
              Действуют скидки для многодетных семей и при оплате периода одним платежом. Точные
              условия уточняйте в академии.
            </p>
            <button type="button" className="btn btn-lime" onClick={onOpenContact}>
              Задать вопрос <ArrowRight />
            </button>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="program-related" aria-labelledby="related-title">
          <h2 className="program-related-title" id="related-title">
            Ещё на {faculty.chip.toLowerCase()} факультете
          </h2>
          <ul className="program-related-list">
            {related.map((p) => (
              <li key={p.id}>
                <a className="program-related-card" href={`#/program/${p.id}`}>
                  <img src={p.image} alt="" loading="lazy" />
                  <div>
                    <h3>{p.title}</h3>
                    <p>{faculty.age} · {faculty.intensity}</p>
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
