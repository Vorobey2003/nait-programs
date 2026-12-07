import { ArrowRight } from 'lucide-react';
import { useReveal } from '../../hooks/useReveal';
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
  useReveal();
  return (
    <main>
      <div className="page-head container">
        <p className="page-overtitle">Поступление</p>
        <h1 className="page-title">Как записать ребёнка в НАИТ</h1>
        <p className="page-text">
          Запись идёт через приёмную комиссию: мы подбираем факультет и группу по возрасту, интересам
          и уровню подготовки. Ниже — шаги, стоимость и ответы на частые вопросы.
        </p>
      </div>

      <section className="page-section container" aria-labelledby="steps-title">
        <h2 className="page-subtitle reveal" id="steps-title">
          Шаги поступления
        </h2>
        <ol className="admission-steps">
          <li className="reveal">
            <span className="admission-number">1</span>
            <div>
              <strong>Свяжитесь с академией</strong>
              <p>Позвоните или напишите нам — ответим на вопросы и предложим подходящие варианты.</p>
            </div>
          </li>
          <li className="reveal">
            <span className="admission-number">2</span>
            <div>
              <strong>Диагностика</strong>
              <p>Определяем интересы и стартовый уровень ребёнка.</p>
            </div>
          </li>
          <li className="reveal">
            <span className="admission-number">3</span>
            <div>
              <strong>Подбор программы и группы</strong>
              <p>Учитываем возраст и реальную подготовку — не просто желаемый факультет.</p>
            </div>
          </li>
          <li className="reveal">
            <span className="admission-number">4</span>
            <div>
              <strong>Начало обучения</strong>
              <p>Ребёнок приходит на занятия и с первых недель делает собственные проекты.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="page-section container" aria-labelledby="price-title">
        <h2 className="page-subtitle reveal" id="price-title">
          Стоимость
        </h2>
        <ul className="price-list">
          {faculties.map((f) => (
            <li key={f.id} className="reveal">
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
                    За год <b>{f.priceYear}</b>
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="page-note reveal">
          Скидки для многодетных семей и при оплате периода одним платежом. Точные условия и даты
          старта групп уточняйте в приёмной комиссии: {contacts.phones[0]}.
        </p>
      </section>

      <section className="page-section container" aria-labelledby="faq-title">
        <h2 className="page-subtitle reveal" id="faq-title">
          Вопросы и ответы
        </h2>
        <ul className="faq-list">
          {faq.map((item) => (
            <li key={item.q} className="reveal">
              <strong>{item.q}</strong>
              <p>{item.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="page-cta container reveal">
        <div className="page-cta-box on-dark">
          <h2 className="page-subtitle">Готовы выбрать программу?</h2>
          <div className="home-cta-actions">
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
