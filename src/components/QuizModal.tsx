import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import type { TopicId } from '../data/programs';
import { facultyById, programs, topics } from '../data/programs';
import { useModal } from '../hooks/useModal';
import './QuizModal.css';

interface QuizModalProps {
  onClose: () => void;
  onOpenContact: () => void;
}

type Age = '7–10' | '11–17' | 'any';
type Experience = 'first' | 'some' | 'any';

export function QuizModal({ onClose, onOpenContact }: QuizModalProps) {
  const [step, setStep] = useState<'form' | 'results'>('form');
  const [interests, setInterests] = useState<TopicId[]>([]);
  const [age, setAge] = useState<Age>('any');
  const [experience, setExperience] = useState<Experience>('any');
  const dialogRef = useRef<HTMLDivElement>(null);

  const recommendations = useMemo(() => {
    let pool = programs;
    if (age === '7–10') pool = pool.filter((p) => p.faculty === 'prep');
    if (age === '11–17') pool = pool.filter((p) => p.faculty === 'tech' || p.faculty === 'graph');
    if (interests.length > 0) {
      pool = pool.filter((p) => p.topics.some((t) => interests.includes(t)));
    }
    if (experience !== 'any') pool = pool.filter((p) => p.entry === (experience === 'first'));
    return pool.slice(0, 4);
  }, [age, interests, experience]);

  useModal(dialogRef, onClose);

  const toggleInterest = (id: TopicId) => {
    setInterests((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const openContact = () => {
    onClose();
    onOpenContact();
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
              <p className="quiz-label">Что интересно ученику?</p>
              <div className="quiz-options">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    type="button"
                    className={interests.includes(topic.id) ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => toggleInterest(topic.id)}
                    aria-pressed={interests.includes(topic.id)}
                  >
                    {topic.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-group">
              <p className="quiz-label">Возраст ученика</p>
              <div className="quiz-options">
                {(['any', '7–10', '11–17'] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    className={age === a ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => setAge(a)}
                    aria-pressed={age === a}
                  >
                    {a === 'any' ? 'Любой' : `${a} лет`}
                  </button>
                ))}
              </div>
            </div>

            <div className="quiz-group">
              <p className="quiz-label">Есть ли опыт в IT?</p>
              <div className="quiz-options">
                {(
                  [
                    ['any', 'Не важно'],
                    ['first', 'Пробует впервые'],
                    ['some', 'Хочется сложнее'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    className={experience === value ? 'quiz-option is-active' : 'quiz-option'}
                    onClick={() => setExperience(value)}
                    aria-pressed={experience === value}
                  >
                    {label}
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
            <h3 className="quiz-title" id="quiz-modal-title">Ваша подборка</h3>
            {recommendations.length === 0 ? (
              <div className="quiz-empty">
                <p>
                  По выбранным ответам подходящих программ не нашлось. Попробуйте изменить ответы —
                  например, снять часть фильтров, — или обсудить выбор с академией.
                </p>
                <button type="button" className="btn btn-lime" onClick={openContact}>
                  Связаться с академией <ArrowRight />
                </button>
              </div>
            ) : (
              <>
                <p className="quiz-subtitle">
                  Подробности о каждом варианте есть на странице программы.
                </p>
                <ul className="quiz-results">
                  {recommendations.map((p) => (
                    <li key={p.id}>
                      <a className="quiz-result" href={`#/program/${p.id}`} onClick={onClose}>
                        <img src={p.image} alt="" loading="lazy" />
                        <span className="quiz-result-info">
                          <span className="quiz-result-chip">
                            {facultyById[p.faculty].chip} · {facultyById[p.faculty].age}
                          </span>
                          <span className="quiz-result-title">{p.title}</span>
                          <span className="quiz-result-meta">
                            {facultyById[p.faculty].duration} · {facultyById[p.faculty].intensity}
                          </span>
                        </span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="quiz-result-actions">
                  <a className="btn btn-outline-dark" href="#/programs?all=1" onClick={onClose}>
                    Смотреть весь каталог
                  </a>
                  <button type="button" className="btn btn-lime" onClick={openContact}>
                    Обсудить выбор с академией <ArrowRight />
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
