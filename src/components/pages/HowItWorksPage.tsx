import { useState } from 'react';
import { ArrowRight, Check, Code2, Compass, Layers3, Presentation } from 'lucide-react';
import './pages.css';
import './learning.css';

const stages = [
  { title: 'Попробовать', text: 'Познакомиться с инструментами и решить первые задачи. Выбрать направление, в котором хочется разобраться глубже.', result: 'Первые работы и понимание, что интересно', icon: Compass, color: 'lime' },
  { title: 'Освоить', text: 'Писать программы или работать с графикой на занятиях. Разбирать с преподавателем, что получилось и где можно улучшить решение.', result: 'Навык, который можно применить в новой задаче', icon: Code2, color: 'cobalt' },
  { title: 'Создать', text: 'Применить навыки в своей работе: собрать игру, написать приложение, сделать макет или 3D-сцену.', result: 'Самостоятельная работа для портфолио', icon: Layers3, color: 'violet' },
  { title: 'Показать', text: 'Продемонстрировать проект, объяснить решения и ответить на вопросы. Сохранить работу для портфолио и выбрать следующую задачу.', result: 'Проект, о котором можешь рассказать сам', icon: Presentation, color: 'dark' },
] as const;

export function HowItWorksPage() {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <main className="studio-learning">
      <section className="learning-cover">
        <div className="container learning-opening">
          <div className="studio-enter">
            <p className="page-overtitle studio-label">Как устроено обучение</p>
            <h1 className="page-title">Навыки, которые можно <em>показать.</em></h1>
            <p className="page-text">От первой задачи до своего проекта. На каждом этапе есть работа, по которой видно, что получилось освоить.</p>
          </div>
          <figure className="learning-photo">
            <img src={import.meta.env.BASE_URL + 'images/class-12.webp'} alt="Двое учеников работают за ноутбуками" />
          </figure>
        </div>
      </section>

      <section className="container page-section learning-path" aria-labelledby="stages-title">
        <h2 className="page-subtitle" id="stages-title">Путь ученика</h2>
        <div className="learning-picker" role="group" aria-label="Этапы обучения">
          {stages.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span aria-hidden="true">0{index + 1}</span>{item.title}
            </button>
          ))}
        </div>
        <div className={`learning-stage learning-stage--${stage.color}`}>
          <div className="learning-stage-copy studio-enter" key={stage.title}>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
            <div><Check size={18} aria-hidden="true" /><span>{stage.result}</span></div>
          </div>
          <div className="learning-symbol" aria-hidden="true" key={stage.color}><stage.icon strokeWidth={1.2} /></div>
        </div>
      </section>

      <section className="container editorial-end">
        <div><h2 className="page-subtitle">С чего начать?</h2><p>Посмотрите программы по возрасту и интересам.</p></div>
        <a className="btn btn-lime" href="#/programs?all=1">Смотреть программы <ArrowRight /></a>
      </section>
    </main>
  );
}
