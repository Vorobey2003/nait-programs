import { ArrowRight, ArrowUpRight, BookOpen, Clock3, FolderCheck, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Hero } from './Hero';
import { AcademyJourney } from './AcademyJourney';
import { GameDemo } from './pages/ProjectDemos';
import { contacts, faculties, facultyHref } from '../data/programs';
import './Home.css';

interface HomeProps {
  onOpenQuiz: () => void;
  onOpenContact: () => void;
}

const facultyCaptions = {
  prep: 'Освоиться за компьютером, попробовать логику и собрать свою первую игру.',
  tech: 'Писать код, делать приложения и игры, разбираться в нейросетях.',
  graph: 'Создавать графику, интерфейсы, 3D-сцены и анимацию.',
} as const;

interface ModuleCardProps {
  name: string;
  title: string;
  description: string;
  meta: string;
  href?: string;
  children?: ReactNode;
}

function ModuleCard({ name, title, description, meta, href, children }: ModuleCardProps) {
  const content = (
    <>
      <div className="academy-card-art" aria-hidden="true"><i /><i /><i /></div>
      <div className="academy-card-top">
        <span className="academy-card-mark" aria-hidden="true">наит.</span>
        <span className="academy-card-meta">{meta}</span>
        {href && <span className="academy-card-arrow" aria-hidden="true"><ArrowUpRight /></span>}
      </div>
      <h3 className="academy-card-name"><span lang="en">{name}</span><small>{title}</small></h3>
      <p>{description}</p>
      {children}
    </>
  );
  const className = `academy-card academy-card--${name}`;

  return (
    <li>
      {href ? <a className={className} href={href}>{content}</a> : <article className={className}>{content}</article>}
    </li>
  );
}

export function Home({ onOpenQuiz, onOpenContact }: HomeProps) {
  return (
    <main className="academy-home">
      <Hero variant="home" onOpenQuiz={onOpenQuiz} />

      <section className="container academy-intro" aria-labelledby="academy-intro-title">
        <div className="academy-intro-copy academy-rise">
          <p className="academy-kicker">Новосибирская академия информационных технологий</p>
          <h2 className="home-title" id="academy-intro-title">Интеллект, который становится <em>действием.</em></h2>
          <p>Мы помогаем ребятам 7–17 лет понять, что им интересно в технологиях, и пройти путь от первой попытки до своей работы, которую можно запустить, показать и объяснить.</p>
          <p>Кто-то приходит сделать первую игру, кто-то уже пишет код или рисует и хочет двигаться дальше. В НАИТ можно попробовать несколько направлений, выбрать своё и развивать его из года в год.</p>
          <a className="home-link" href="#/about">Познакомиться с академией <ArrowUpRight size={18} /></a>
        </div>
        <figure className="academy-intro-media academy-rise">
          <img src={import.meta.env.BASE_URL + 'images/class-14.webp'} alt="Преподаватель НАИТ помогает ученице за компьютером" loading="lazy" width="760" height="507" />
        </figure>
      </section>

      <section className="academy-ecosystem" aria-labelledby="academy-ecosystem-title">
        <div className="container">
          <div className="academy-heading academy-rise">
            <h2 className="home-title" id="academy-ecosystem-title">Одна академия.<br /><em>Свой путь.</em></h2>
            <p>Три факультета дают разные точки входа. Их связывает проектная работа: новые навыки сразу есть где применить.</p>
          </div>
          <ul className="academy-grid">
            {faculties.map((faculty) => (
              <ModuleCard
                key={faculty.id}
                name={faculty.brandName}
                title={faculty.title}
                description={facultyCaptions[faculty.id]}
                meta={faculty.age}
                href={facultyHref(faculty)}
              />
            ))}
            <ModuleCard
              name="pro"
              title="Образование взрослых"
              description="Идея направления для тех, кто хочет освоить новую специальность или обновить навыки."
              meta="Концепция"
            />
            <ModuleCard
              name="id"
              title="Паспорт компетенций"
              description="Идея личного профиля: каждый навык подтверждается работой, а портфолио остаётся у ученика после выпуска."
              meta="Концепция"
            >
              <div className="academy-id-flow"><span>Навык</span><ArrowRight /><span>Работа</span><ArrowRight /><span>Защита</span></div>
            </ModuleCard>
            <ModuleCard
              name="projects"
              title="Проектная работа"
              description="От собственной идеи до сайта, игры или 3D-сцены. Посмотрите задачи и попробуйте интерактивные демо."
              meta="Все факультеты"
              href="#/projects"
            />
          </ul>
        </div>
      </section>

      <AcademyJourney />

      <section className="container" aria-labelledby="academy-project-title">
        <div className="academy-project on-dark">
          <div className="academy-project-copy">
            <p className="academy-kicker">наит. projects</p>
            <h2 className="home-title" id="academy-project-title">У каждой игры есть автор.</h2>
            <p>В Scratch ребята придумывают героя и правила, собирают игру из блоков и проверяют, как она работает. Соберите три кристалла в демо — это демонстрация механики для такой учебной задачи.</p>
            <a className="home-link" href="#/projects">Больше примеров <ArrowUpRight size={18} /></a>
          </div>
          <GameDemo />
        </div>
      </section>

      <section className="container academy-parents" aria-labelledby="academy-parents-title">
        <div className="academy-heading academy-rise">
          <h2 className="home-title" id="academy-parents-title">Что важно родителям.</h2>
          <p>Как проходят занятия, где смотреть результаты и с кем обсудить первый шаг.</p>
        </div>
        <div className="academy-parent-grid">
          <article className="academy-rise"><Users aria-hidden="true" /><h3>Небольшие группы</h3><p>6–12 учеников. Преподаватель видит, как ребёнок решает задачу и где нужна помощь.</p><a className="home-link" href="#/teachers">Познакомиться с командой <ArrowUpRight size={16} /></a></article>
          <article className="academy-rise"><FolderCheck aria-hidden="true" /><h3>Результат в работах</h3><p>Можно посмотреть, что ребёнок сделал, и попросить его рассказать, как это устроено.</p></article>
          <article className="academy-rise"><Clock3 aria-hidden="true" /><h3>Понятные условия</h3><p>Возраст, формат, стоимость и порядок записи собраны на странице поступления.</p><a className="home-link" href="#/admission">Условия поступления <ArrowUpRight size={16} /></a></article>
          <article className="academy-rise"><BookOpen aria-hidden="true" /><h3>Лицензия</h3><p>НАИТ работает по образовательной лицензии.</p><a className="home-link" href={contacts.orgInfo}>Сведения об академии <ArrowUpRight size={16} /></a></article>
        </div>
      </section>

      <section className="container" aria-labelledby="academy-contact-title">
        <div className="academy-contact on-dark">
          <div className="academy-contact-copy">
            <h2 className="home-title" id="academy-contact-title">С чего начнёт ваш ребёнок?</h2>
            <p>Ответьте на четыре вопроса и посмотрите, какие программы подходят и почему. Если хотите обсудить расписание и группу, свяжитесь с приёмной комиссией.</p>
            <div className="academy-actions">
              <button className="btn btn-lime" type="button" onClick={onOpenQuiz}>Подобрать программу <ArrowRight /></button>
              <button className="btn btn-outline-light" type="button" onClick={onOpenContact}>Связаться с академией</button>
            </div>
          </div>
          <a className="academy-phone" href={contacts.phoneHrefs[0]}><span>Приёмная комиссия</span>{contacts.phones[0]}</a>
        </div>
      </section>
    </main>
  );
}
