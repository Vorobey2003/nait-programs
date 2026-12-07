import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { contacts } from '../../data/programs';
import { useModal } from '../../hooks/useModal';
import './pages.css';

const gallery = [
  { src: 'class-10.webp', label: 'Занятие в компьютерном классе' },
  { src: 'class-14.webp', label: 'Разбор задачи с преподавателем' },
  { src: 'class-12.webp', label: 'Работа за ноутбуками' },
  { src: 'class-11.webp', label: 'Обсуждение на занятии' },
];
const imagePath = import.meta.env.BASE_URL + 'images/';

function PhotoViewer({ initial, onClose }: { initial: number; onClose: () => void }) {
  const [active, setActive] = useState(initial);
  const panel = useRef<HTMLDivElement>(null);
  const shift = useCallback((direction: number) => {
    setActive((value) => (value + gallery.length + direction) % gallery.length);
  }, []);
  useModal(panel, onClose);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        shift(event.key === 'ArrowRight' ? 1 : -1);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shift]);

  const photo = gallery[active];
  return (
    <div className="life-viewer on-dark" role="dialog" aria-modal="true" aria-label="Фотографии с занятий НАИТ" onClick={onClose}>
      <div className="life-viewer-panel" ref={panel} onClick={(event) => event.stopPropagation()}>
        <button className="life-viewer-close" type="button" onClick={onClose} aria-label="Закрыть фотографию"><X /></button>
        <figure>
          <img key={photo.src} src={imagePath + photo.src} alt={photo.label} />
          <figcaption aria-live="polite">{photo.label} · {active + 1}/{gallery.length}</figcaption>
        </figure>
        <div className="life-viewer-nav">
          <button type="button" onClick={() => shift(-1)} aria-label="Предыдущая фотография"><ArrowLeft /></button>
          <button type="button" onClick={() => shift(1)} aria-label="Следующая фотография"><ArrowRight /></button>
        </div>
      </div>
    </div>
  );
}

export function LifePage() {
  const [photo, openPhoto] = useState<number | null>(null);
  const closePhoto = useCallback(() => openPhoto(null), []);

  return (
    <main className="life-page">
      <section className="life-cover on-dark">
        <div className="container page-head life-head">
          <div className="studio-enter">
            <p className="page-overtitle studio-label">Студенческая жизнь</p>
            <h1 className="page-title">Один день<br />в <em>академии.</em></h1>
          </div>
          <p className="page-text studio-enter">Обсуждения, работа за компьютерами и момент, когда наконец всё получилось. Загляните в классы НАИТ.</p>
        </div>
        <div className="container" aria-label="Фотографии с занятий НАИТ">
          <div className="life-gallery">
            {gallery.map(({ src, label }, index) => (
              <button className="life-tile" type="button" key={src} onClick={() => openPhoto(index)} aria-label={`Открыть фотографию. ${label}`}>
                <img src={imagePath + src} alt="" loading={index === 0 ? 'eager' : 'lazy'} />
                <span>{label}<Maximize2 size={18} aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container page-section editorial-intro">
        <h2 className="page-subtitle">Что происходит в НАИТ</h2>
        <div className="editorial-links">
          <a href={contacts.telegram} target="_blank" rel="noreferrer">Новости в Telegram <ArrowUpRight /></a>
          <a href={contacts.vk} target="_blank" rel="noreferrer">Сообщество ВКонтакте <ArrowUpRight /></a>
          <a href={contacts.gallery} target="_blank" rel="noreferrer">Фотогалерея академии <ArrowUpRight /></a>
        </div>
      </section>
      <div className="container editorial-end">
        <h2 className="page-subtitle">Найди своё направление</h2>
        <a className="btn btn-lime" href="#/programs">Выбрать программу <ArrowRight /></a>
      </div>
      {photo !== null && <PhotoViewer initial={photo} onClose={closePhoto} />}
    </main>
  );
}
