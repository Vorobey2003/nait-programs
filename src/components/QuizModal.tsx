import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FacultyId, TopicId } from '../data/programs';
import { facultyById, topics } from '../data/programs';
import { programCover } from '../data/programPresentation';
import { recommendPrograms } from '../data/programMatching';
import type { AgeGroup, Experience, Goal, QuizAnswers } from '../data/programMatching';
import { useModal } from '../hooks/useModal';
import './QuizModal.css';

interface QuizModalProps {
  onClose: () => void;
  onOpenContact: () => void;
  preferredFaculty?: FacultyId;
}

interface Choice<T> { value: T; label: string; detail: string }

const ages: Choice<AgeGroup>[] = [
  { value: 'junior', label: '7–10 лет', detail: 'Подготовительный факультет и первые проекты' },
  { value: 'teen', label: '11–17 лет', detail: 'Технический и графический факультеты' },
  { value: 'any', label: 'Сравнить все возрасты', detail: 'Подборка из разных факультетов' },
];

const experiences: Choice<Experience>[] = [
  { value: 'new', label: 'Начинает с нуля', detail: 'Ещё не занимался кодом, дизайном или 3D' },
  { value: 'tried', label: 'Уже пробовал', detail: 'Делал простые задания по урокам или с помощью' },
  { value: 'projects', label: 'Есть свои работы', detail: 'Самостоятельно делал проект или учился на курсе' },
  { value: 'unsure', label: 'Пока сложно оценить', detail: 'Подойдут варианты разного уровня' },
];

const goals: Choice<Goal>[] = [
  { value: 'explore', label: 'Попробовать и выбрать', detail: 'Познакомиться с направлением и понять, нравится ли оно' },
  { value: 'make', label: 'Сделать свой проект', detail: 'Применить навыки в игре, на сайте, в приложении или визуальной работе' },
  { value: 'deepen', label: 'Углубиться в тему', detail: 'Развить то, что уже интересно, и взять задачи посложнее' },
];

const questions = [
  { label: 'Возраст', title: 'Сколько лет ученику?', detail: 'Начнём с программ для подходящей возрастной группы.' },
  { label: 'Интересы', title: 'Что хочется попробовать?', detail: 'Можно выбрать несколько тем. Если пока неизвестно, переходите дальше.' },
  { label: 'Опыт', title: 'Что уже пробовал ученик?', detail: 'Это поможет понять, с какого уровня начать.' },
  { label: 'Цель', title: 'Что важнее сейчас?', detail: 'По цели расставим подходящие программы в порядке приоритета.' },
];

function QuizChoices<T extends string>({ name, choices, value, onChange }: {
  name: string;
  choices: Choice<T>[];
  value: T | null;
  onChange: (value: T) => void;
}) {
  return (
    <div className="quiz-choices" role="group" aria-labelledby="quiz-question">
      {choices.map(({ value: option, label, detail }) => (
        <label className="quiz-choice" key={option}>
          <input type="radio" name={name} checked={option === value} onChange={() => onChange(option)} />
          <span><strong>{label}</strong><small>{detail}</small></span>
        </label>
      ))}
    </div>
  );
}

export function QuizModal({ onClose, onOpenContact, preferredFaculty }: QuizModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    age: preferredFaculty ? (preferredFaculty === 'prep' ? 'junior' : 'teen') : null,
    interests: [],
    experience: null,
    goal: null,
  });
  const dialogRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = questions[step];
  const showingResults = !question;
  const ready = [answers.age !== null, true, answers.experience !== null, answers.goal !== null][step];
  useModal(dialogRef, onClose);

  useEffect(() => {
    if (step === 0 && document.activeElement === headingRef.current) return;
    dialogRef.current?.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function updateAnswer<K extends keyof QuizAnswers>(field: K, value: QuizAnswers[K]) {
    setAnswers((current) => ({ ...current, [field]: value }));
  }

  function toggleInterest(topic: TopicId) {
    setAnswers((current) => ({
      ...current,
      interests: current.interests.includes(topic)
        ? current.interests.filter((item) => item !== topic)
        : [...current.interests, topic],
    }));
  }

  function openContact() {
    onClose();
    onOpenContact();
  }

  const recommendation = showingResults ? recommendPrograms(answers, preferredFaculty) : null;
  const summary = [
    ages.find((item) => item.value === answers.age)?.label,
    answers.interests.length ? `Темы: ${answers.interests.length}` : 'Любые темы',
    experiences.find((item) => item.value === answers.experience)?.label,
    goals.find((item) => item.value === answers.goal)?.label,
  ];

  return (
    <div className="quiz-overlay" role="dialog" aria-modal="true" aria-labelledby="quiz-modal-title">
      <div className="quiz-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="quiz-panel" ref={dialogRef}>
        <header className="quiz-header on-dark">
          <p id="quiz-modal-title">Подбор программы</p>
          <button type="button" className="quiz-close" onClick={onClose} aria-label="Закрыть"><X size={21} /></button>
          <ol className="quiz-progress" aria-label="Шаги подбора">
            {questions.map((item, index) => (
              <li key={item.label} aria-current={step === index ? 'step' : undefined} data-filled={index <= step}>{item.label}</li>
            ))}
          </ol>
        </header>

        <div className="quiz-body">
          <h2 ref={headingRef} tabIndex={-1} data-initial-focus className="quiz-title" id="quiz-question">
            {question?.title ?? 'Ваша подборка'}
          </h2>

          {question && <>
            <p className="quiz-subtitle">{question.detail}</p>
            {step === 0 && <QuizChoices name="age" choices={ages} value={answers.age} onChange={(value) => updateAnswer('age', value)} />}
            {step === 1 && <div className="quiz-choices quiz-interests" role="group" aria-labelledby="quiz-question">
              {topics.map(({ id, title }) => (
                <label key={id} className="quiz-choice">
                  <input type="checkbox" checked={answers.interests.includes(id)} onChange={() => toggleInterest(id)} />
                  <span><strong>{title}</strong></span>
                </label>
              ))}
            </div>}
            {step === 2 && <QuizChoices name="experience" choices={experiences} value={answers.experience} onChange={(value) => updateAnswer('experience', value)} />}
            {step === 3 && <QuizChoices name="goal" choices={goals} value={answers.goal} onChange={(value) => updateAnswer('goal', value)} />}
            <div className="quiz-actions">
              {step > 0 && <button className="quiz-back" type="button" onClick={() => setStep(step - 1)}><ArrowLeft size={17} /> Назад</button>}
              <button className="btn btn-lime" type="button" disabled={!ready} onClick={() => setStep(step + 1)}>
                {step === questions.length - 1 ? 'Показать подборку' : 'Дальше'} <ArrowRight />
              </button>
            </div>
          </>}

          {recommendation && <>
            <div className="quiz-summary" aria-label="Ваши ответы">
              {summary.map((item, index) => (
                <button type="button" key={questions[index].label} aria-label={`Изменить ответ «${questions[index].label}» (${item})`} onClick={() => setStep(index)}>{item}</button>
              ))}
            </div>
            {recommendation.items.length ? <>
              <p className="quiz-subtitle">Совпадений в каталоге: {recommendation.total}. {recommendation.total > recommendation.items.length ? `Показываем первые ${recommendation.items.length}.` : 'Условия и уровень группы можно уточнить в академии.'}</p>
              <ul className="quiz-results">
                {recommendation.items.map(({ program, reasons }) => {
                  const faculty = facultyById[program.faculty];
                  return (
                    <li key={program.id}>
                      <a className="quiz-result" href={`#/program/${program.id}`} onClick={onClose}>
                        <img src={programCover(program)} alt="" loading="lazy" />
                        <span className="quiz-result-info">
                          <span className="quiz-result-chip">наит. {faculty.brandName} · {faculty.age}</span>
                          <strong>{program.title}</strong>
                          <span className="quiz-result-description">{program.description}</span>
                          <span className="quiz-result-reasons">{reasons.join(' · ')}</span>
                        </span>
                        <ArrowRight size={18} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </> : <div className="quiz-empty">
              <p>По этим ответам совпадений нет. Попробуйте выбрать другие интересы или обсудите с академией, с чего начать.</p>
              <button type="button" className="quiz-back" onClick={() => setStep(1)}><ArrowLeft size={17} /> Изменить интересы</button>
            </div>}
            <div className="quiz-actions quiz-result-actions">
              <a className="btn btn-outline-dark" href="#/programs?all=1" onClick={onClose}>Весь каталог</a>
              <button type="button" className="btn btn-lime" onClick={openContact}>Обсудить выбор <ArrowRight /></button>
            </div>
          </>}
        </div>
      </div>
    </div>
  );
}
