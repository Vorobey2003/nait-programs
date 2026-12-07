import { ArrowRight } from 'lucide-react';
import './CareerQuizBanner.css';

interface CareerQuizBannerProps {
  onOpenQuiz: () => void;
}

export function CareerQuizBanner({ onOpenQuiz }: CareerQuizBannerProps) {
  return (
    <section className="banner-section container" aria-labelledby="quiz-title">
      <div className="banner on-dark">
        <img
          className="banner-image"
          src={import.meta.env.BASE_URL + "images/campaign-learning.webp"}
          alt=""
          loading="lazy"
        />
        <div className="banner-content">
          <p className="banner-overtitle">Поможем с выбором</p>
          <h2 className="banner-title" id="quiz-title">
            Не знаете, какая программа подойдёт?
          </h2>
          <p className="banner-description">
            Ответьте на четыре вопроса о возрасте, интересах, опыте и цели. Покажем, какие программы подходят и почему.
          </p>
        </div>
        <button type="button" className="btn btn-lime banner-button" onClick={onOpenQuiz}>
          Пройти тест <ArrowRight />
        </button>
      </div>
    </section>
  );
}
