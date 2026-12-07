import { ArrowRight, ArrowUpRight, Code2, Compass, GraduationCap, Palette, Users } from 'lucide-react';
import { Hero } from './Hero';
import { CareerQuizBanner } from './CareerQuizBanner';
import { contacts, faculties } from '../data/programs';
import './Home.css';

interface HomeProps {
  onOpenQuiz: () => void;
}

const directions = {
  prep: { icon: Compass, title: 'Первые шаги в IT', description: 'Компьютер, логика и первые игры' },
  tech: { icon: Code2, title: 'Разработка и технологии', description: 'Программирование, игры и нейросети' },
  graph: { icon: Palette, title: 'Дизайн и 3D', description: 'Графика, анимация и цифровые продукты' },
};

export function Home({ onOpenQuiz }: HomeProps) {
  return (
    <main>
      <Hero variant="home" onOpenQuiz={onOpenQuiz} />

      <section className="container home-directions" aria-labelledby="faculties-title">
        <div className="home-directions-intro">
          <h2 className="home-title" id="faculties-title">Направления обучения</h2>
          <p>Выберите, что хочется попробовать.</p>
          <a className="home-link" href="#/programs?all=1">Весь каталог <ArrowRight size={17} /></a>
        </div>
        <ul className="home-directions-list">
          {faculties.map((faculty) => {
            const { icon: Icon, title, description } = directions[faculty.id];
            return (
              <li key={faculty.id}>
                <a className={`home-direction home-direction--${faculty.id}`} href={`#/programs?f=${faculty.id}`}>
                  <div className="home-direction-icons"><Icon size={31} /><ArrowUpRight size={21} /></div>
                  <span>{faculty.age}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container" aria-labelledby="practice-title">
        <a className="home-practice on-dark" href="#/projects">
          <img src={import.meta.env.BASE_URL + 'images/campaign-projects.webp'} alt="" loading="lazy" />
          <div className="home-practice-copy">
            <p className="home-kicker">Практика и портфолио</p>
            <h2 className="home-title" id="practice-title">От идеи до своего проекта.</h2>
            <p>Написать игру, собрать сайт или создать 3D-сцену. Ребята применяют знания в своей работе и учатся объяснять, как она устроена.</p>
          </div>
          <span className="home-practice-button" aria-hidden="true"><ArrowUpRight size={28} /></span>
        </a>
      </section>

      <section className="container home-benefits" aria-label="Как учатся в НАИТ">
        <div><Compass /><div><h3>Путь на несколько лет</h3><p>От первых проб к выбранной специализации.</p></div></div>
        <div><Code2 /><div><h3>Практика</h3><p>Код, дизайн и проекты на занятиях.</p></div></div>
        <div><Users /><div><h3>Небольшие группы</h3><p>6–12 человек, чтобы преподаватель видел работу каждого.</p></div></div>
        <div><GraduationCap /><div><h3>Образовательная лицензия</h3><a href={contacts.orgInfo}>Сведения об академии <ArrowUpRight size={14} /></a></div></div>
      </section>

      <section className="container home-learning" aria-labelledby="learning-title">
        <img src={import.meta.env.BASE_URL + 'images/class-14.webp'} alt="Преподаватель помогает ученице за компьютером" loading="lazy" />
        <div>
          <p className="home-kicker">Как устроено обучение</p>
          <h2 className="home-title" id="learning-title">Интеллект, который становится действием.</h2>
          <p>Первая задача, обратная связь наставника, свой проект. С каждым этапом у ученика больше самостоятельности и работ, которые он может показать.</p>
          <a className="home-link" href="#/how-it-works">Посмотреть путь ученика <ArrowRight size={17} /></a>
        </div>
      </section>

      <CareerQuizBanner onOpenQuiz={onOpenQuiz} />
    </main>
  );
}
