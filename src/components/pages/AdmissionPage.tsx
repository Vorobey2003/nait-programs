import { ArrowRight } from 'lucide-react';
import { contacts, faculties } from '../../data/programs';
import './pages.css';

interface AdmissionPageProps {
  onOpenQuiz: () => void;
  onOpenContact: () => void;
}

const faq = [
  {
    q: 'В каком возрасте можно начать?',
    a: 'Подготовительный факультет — с 7 до 10 лет, технический и графический — с 11 до 17 лет. Группа подбирается с учётом возраста и подготовки.',
  },
  {
    q: 'Сколько ребят в группе?',
    a: '6–12 учеников. Такой формат позволяет преподавателю видеть работу каждого ребёнка.',
  },
  {
    q: 'Есть ли скидки?',
    a: 'Действует гибкая система скидок, включая скидки для многодетных семей и при оплате полного года, полугода или трёх месяцев одним платежом.',
  },
  {
    q: 'Какая лицензия у академии?',
    a: `Образовательная лицензия ${contacts.license}. Сведения об организации опубликованы на наит.рф.`,
  },
];

export function AdmissionPage({ onOpenQuiz, onOpenContact }: AdmissionPageProps) {
  return (
    <main>
      <section className="admission-cover">
        <div className="container editorial-split">
          <div className="studio-enter">
            <p className="page-overtitle studio-label">Поступление</p>
            <h1 className="page-title">Начните с выбора группы.</h1>
            <p className="page-text">Расскажите, сколько лет ребёнку, что ему интересно и чем он уже занимался. Приёмная комиссия поможет с программой и расписанием.</p>
          </div>
          <div className="admission-contact on-dark studio-enter">
            <h2>Приёмная комиссия</h2>
            <a href={contacts.phoneHrefs[0]}>{contacts.phones[0]}</a>
            <p>{contacts.hours.join(' · ')}</p>
            <button type="button" className="btn btn-lime" onClick={onOpenContact}>Связаться с академией <ArrowRight /></button>
          </div>
        </div>
      </section>

      <section className="page-section container" aria-labelledby="steps-title">
        <h2 className="page-subtitle" id="steps-title">
          Шаги поступления
        </h2>
        <ol className="admission-steps">
          <li>
            <span className="admission-number">1</span>
            <div>
              <strong>Свяжитесь с академией</strong>
              <p>Позвоните или напишите нам — ответим на вопросы и предложим подходящие варианты.</p>
            </div>
          </li>
          <li>
            <span className="admission-number">2</span>
            <div>
              <strong>Диагностика</strong>
              <p>Определяем интересы и стартовый уровень ребёнка.</p>
            </div>
          </li>
          <li>
            <span className="admission-number">3</span>
            <div>
              <strong>Подбор программы и группы</strong>
              <p>Приёмная комиссия предлагает подходящую группу и обсуждает расписание.</p>
            </div>
          </li>
          <li>
            <span className="admission-number">4</span>
            <div>
              <strong>Начало обучения</strong>
              <p>Ребёнок знакомится с группой и приступает к первым практическим задачам.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="page-section container" aria-labelledby="price-title">
        <h2 className="page-subtitle" id="price-title">
          Стоимость
        </h2>
        <ul className="price-list">
          {faculties.map((f) => (
            <li key={f.id}>
              <span className="faculty-accent" style={{ background: f.accent }} aria-hidden="true" />
              <strong>{f.title}</strong>
              <span className="price-age">{f.age}</span>
              <ul className="price-details">
                <li>Обучение: {f.duration}</li>
                <li>{f.intensity}</li>
                <li>Группа: {f.groupSize}</li>
              </ul>
              <div className="price-values">
                <span>
                  Помесячно <b>{f.priceMonthly}</b>
                </span>
                {f.priceYear && (
                  <span>
                    При оплате за год <b>{f.priceYear}</b>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="page-note">
          Скидки для многодетных семей и при оплате периода одним платежом. Точные условия и даты
          старта групп уточняйте в приёмной комиссии. <a href={contacts.tuition}>Стоимость на сайте академии</a>.
        </p>
      </section>

      <section className="page-section container" aria-labelledby="faq-title">
        <h2 className="page-subtitle" id="faq-title">
          Вопросы и ответы
        </h2>
        <ul className="faq-list">
          {faq.map((item) => (
            <li key={item.q}>
              <details>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-cta container">
        <div className="studio-callout on-dark">
          <h2 className="page-subtitle">Готовы выбрать программу?</h2>
          <div className="page-cta-actions">
            <button type="button" className="btn btn-lime" onClick={onOpenQuiz}>
              Подобрать программу <ArrowRight />
            </button>
            <button type="button" className="btn btn-outline-light" onClick={onOpenContact}>
              Связаться с академией
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
