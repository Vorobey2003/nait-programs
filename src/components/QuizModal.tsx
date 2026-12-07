import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { CategoryId, ProgramFormat, ProgramLevel } from '../data/programs';
import { categories, categoryById, programs } from '../data/programs';
import './QuizModal.css';

interface QuizModalProps {
  onClose: () => void;
}

type Step = 'form' | 'results';

export function QuizModal({ onClose }: QuizModalProps) {
  const [step, setStep] = useState<Step>('form');
  const [interests, setInterests] = useState<CategoryId[]>([]);
  const [format, setFormat] = useState<ProgramFormat | 'any'>('any');
  const [level, setLevel] = useState<ProgramLevel | 'any'>('any');
  const dialogRef = useRef<HTMLDivElement>(null);

  const recommendations = useMemo(() => {
    const pool = interests.length > 0 ? interests : categories.map((c) => c.id);
    const matches = programs.filter(
      (p) =>
        pool.includes(p.category) &&
        (format === 'any' || p.format === format) &&
        (level === 'any' || p.level === level),
    );
    if (matches.length > 0) return matches.slice(0, 3);
    return programs.filter((p) => pool.includes(p.category)).slice(0, 3);
  }, [interests, format, level]);

  useEffect(() => {
    dialogRef.current?.querySelector<HTMLElement>('button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const toggleInterest = (id: CategoryId) => {
    setInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <div className="quiz-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
      <div className="quiz-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="quiz-panel" ref={dialogRef}>
        <button type="button" className="quiz-close" onClick={onClose} aria-label="Закрыть">
          <X size={20} />
        </button>

        {step === 'form' ? (
          <>
            <h3 className="quiz-title" id="quiz-modal-title">
              Подобрать программу
            </h3>
            <p className="quiz-subtitle">Ответьте на три вопроса — покажем подходящие направления.</p>

            <div className="quiz-group">
              <p className="quiz-label">Что вам интересно?</p>
              <div className="quiz-options">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={interests.includes(c.id) ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => toggleInterest(c.id)}
                    aria-pressed={interests.includes(c.id)}
                  >
                    {c.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-group">
              <p className="quiz-label">Формат обучения</p>
              <div className="quiz-options">
                {(['any', 'Очно', 'Онлайн', 'Смешанный'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={format === f ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => setFormat(f)}
                  >
                    {f === 'any' ? 'Любой' : f}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-group">
              <p className="quiz-label">Уровень подготовки</p>
              <div className="quiz-options">
                {(['any', 'Начальный', 'Средний', 'Продвинутый'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    className={level === l ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => setLevel(l)}
                  >
                    {l === 'any' ? 'Любой' : l}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className="btn btn-lime quiz-submit" onClick={() => setStep('results')}>
              Показать подборку <ArrowRight />
            </button>
          </>
        ) : (
          <>
            <button type="button" className="quiz-back" onClick={() => setStep('form')}>
              <ArrowLeft size={16} /> Изменить ответы
            </button>
            <h3 className="quiz-title">Ваша подборка</h3>
            <p className="quiz-subtitle">
              Подобрали {recommendations.length} подходящих программы. Подробности — на страницах
              направлений.
            </p>
            <ul className="quiz-results">
              {recommendations.map((p) => (
                <li key={p.id}>
                  <a className="quiz-result" href={`#/program/${p.id}`} onClick={onClose}>
                    <img src={p.image} alt="" loading="lazy" />
                    <span className="quiz-result-info">
                      <span className="quiz-result-chip">{categoryById[p.category].title}</span>
                      <span className="quiz-result-title">{p.title}</span>
                      <span className="quiz-result-meta">
                        {p.format} · {p.duration} · {p.level}
                      </span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <a className="btn btn-outline-dark quiz-all" href="#/" onClick={onClose}>
              Смотреть весь каталог
            </a>
          </>
        )}
      </div>
    </div>
  );
}
