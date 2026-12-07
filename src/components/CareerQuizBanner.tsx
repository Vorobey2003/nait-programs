import { ArrowRight } from 'lucide-react';
import './CareerQuizBanner.css';

interface CareerQuizBannerProps {
  onOpenQuiz: () => void;
}

export function CareerQuizBanner({ onOpenQuiz }: CareerQuizBannerProps) {
  return (
    <section className="banner-section container" aria-labelledby="quiz-title">
      <div className="banner on-dark reveal">
        <img
          className="banner-image"
          src={import.meta.env.BASE_URL + "images/class-14.webp"}
          alt="Преподаватель НАИТ помогает ученице за компьютером"
          loading="lazy"
        />
        <div className="banner-content">
          <p className="banner-overtitle">Поможем с выбором</p>
          <h3 className="banner-title" id="quiz-title">
            Не знаете, какая программа подойдёт именно вам?
          </h3>
          <p className="banner-description">
            Пройдите короткий тест и получите персональную подборку направлений обучения.
          </p>
        </div>
        <button type="button" className="btn btn-lime banner-button" onClick={onOpenQuiz}>
          Пройти тест <ArrowRight />
        </button>
      </div>
    </section>
  );
}
