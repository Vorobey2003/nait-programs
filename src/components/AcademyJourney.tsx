import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { facultyById } from '../data/programs';
import './AcademyJourney.css';

const stages = [
  {
    title: 'Попробовать',
    description: 'Познакомиться с инструментами и понять, что увлекает больше всего. Начать с задачи, которую можно решить уже на занятии.',
    example: 'Первые задачи',
    image: 'class-11.webp',
  },
  {
    title: 'Освоить',
    description: 'Закрепить новые приёмы на практике. Разобрать решение с преподавателем, исправить ошибки и попробовать ещё раз.',
    example: 'Работа с инструментом',
    image: 'class-14.webp',
  },
  {
    title: 'Создать',
    description: 'Применить навыки в самостоятельной работе. У сайта, игры или 3D-сцены появляется собственная задача и авторское решение.',
    example: 'Свой проект',
    image: 'class-12.webp',
  },
  {
    title: 'Показать',
    description: 'Продемонстрировать проект, объяснить решения и добавить работу в портфолио. Так можно увидеть, чему ребёнок научился.',
    example: 'Работы для портфолио',
    image: 'class-10.webp',
  },
];

const imagePath = import.meta.env.BASE_URL + 'images/';

export function AcademyJourney() {
  const track = useRef<HTMLDivElement>(null);
  const [{ active, previous }, setScene] = useState({ active: 0, previous: 0 });

  useEffect(() => {
    const root = track.current;
    if (!root) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>('.journey-step'));
    const motion = matchMedia('(min-width: 860px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)');
    let visible = false;
    let frame = 0;

    function update() {
      if (!root) return;
      frame = 0;
      const topPositions = steps.map((step) => step.getBoundingClientRect().top);
      const trigger = window.innerHeight * 0.51;
      const first = topPositions[0];
      const span = topPositions[topPositions.length - 1] - first;
      const fraction = Math.min(1, Math.max(0, (trigger - first) / Math.max(1, span)));
      root.style.setProperty('--journey-progress', fraction.toFixed(3));
      const next = Math.max(0, topPositions.findLastIndex((top) => top <= trigger));
      setScene((scene) => scene.active === next ? scene : { active: next, previous: scene.active });
    }

    function schedule() {
      if (visible && motion.matches && !frame) frame = requestAnimationFrame(update);
    }

    function changeMode() {
      if (motion.matches) schedule();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        setScene({ active: 0, previous: 0 });
        root?.style.removeProperty('--journey-progress');
      }
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { rootMargin: '10% 0px' });

    intersection.observe(root);
    motion.addEventListener('change', changeMode);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      intersection.disconnect();
      motion.removeEventListener('change', changeMode);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="container academy-path" aria-labelledby="academy-path-title">
      <div className="academy-heading academy-rise">
        <h2 className="home-title" id="academy-path-title">Прогресс,<br />который <em>видно.</em></h2>
        <p>{facultyById.prep.duration} на подготовительном, {facultyById.tech.duration} на техническом и графическом факультетах. Вот как меняются задачи по мере обучения.</p>
      </div>

      <div ref={track} className="journey-grid" data-stage={active}>
        <div className="journey-showcase on-dark" aria-hidden="true">
          <div className="journey-gallery">
            {stages.map((stage, index) => (
              <div key={stage.title} className="journey-frame" data-current={active === index} data-previous={previous === index} data-frame={index}>
                <img src={imagePath + stage.image} alt="" loading="lazy" />
                <div className="journey-frame-index">0{index + 1}</div>
                <div className="journey-frame-label"><span>{stage.example}</span></div>
              </div>
            ))}
          </div>
          <div className="journey-chapters">
            {stages.map((stage, index) => <span key={stage.title} data-current={active === index}>{stage.title}</span>)}
          </div>
        </div>
        <ol className="journey-steps">
          {stages.map(({ title, description, example, image }, index) => (
            <li className="journey-step" data-current={active === index} key={title}>
              <div className="journey-marker" aria-hidden="true">0{index + 1}</div>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="journey-result">{example}</span>
                <img className="journey-step-photo" src={imagePath + image} alt="" loading="lazy" />
              </div>
            </li>
          ))}
        </ol>
      </div>
      <a className="home-link journey-link" href="#/how-it-works">Подробнее об обучении <ArrowUpRight size={18} /></a>
    </section>
  );
}
