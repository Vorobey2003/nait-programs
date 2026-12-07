import { useEffect, useRef } from 'react';
import { Clock, Mail, MapPin, Phone, Send, X } from 'lucide-react';
import { contacts } from '../data/programs';
import './ContactModal.css';

interface ContactModalProps {
  onClose: () => void;
}

export function ContactModal({ onClose }: ContactModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dialogRef.current?.querySelector<HTMLElement>('a, button')?.focus();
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

  return (
    <div className="contact-overlay" role="dialog" aria-modal="true" aria-labelledby="contact-title">
      <div className="contact-backdrop" onClick={onClose} aria-hidden="true" />
      <div className="contact-panel" ref={dialogRef}>
        <button type="button" className="contact-close" onClick={onClose} aria-label="Закрыть">
          <X size={20} />
        </button>
        <h3 className="contact-title" id="contact-title">
          Связаться с академией
        </h3>
        <p className="contact-subtitle">
          Ответим на вопросы о программах и поможем записать ребёнка на первое занятие.
        </p>
        <ul className="contact-list">
          <li>
            <Phone size={18} aria-hidden="true" />
            <div>
              <span>Телефон приёмной</span>
              {contacts.phones.map((phone, i) => (
                <a key={phone} href={contacts.phoneHrefs[i]}>
                  {phone}
                </a>
              ))}
            </div>
          </li>
          <li>
            <Mail size={18} aria-hidden="true" />
            <div>
              <span>Почта</span>
              <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
            </div>
          </li>
          <li>
            <Send size={18} aria-hidden="true" />
            <div>
              <span>Telegram и ВКонтакте</span>
              <a href={contacts.telegram} target="_blank" rel="noreferrer">
                t.me/nait_nsk
              </a>
              <a href={contacts.vk} target="_blank" rel="noreferrer">
                vk.com/nait_nsk
              </a>
            </div>
          </li>
          <li>
            <Clock size={18} aria-hidden="true" />
            <div>
              <span>Часы работы</span>
              {contacts.hours.map((h) => (
                <em key={h}>{h}</em>
              ))}
            </div>
          </li>
          <li>
            <MapPin size={18} aria-hidden="true" />
            <div>
              <span>Адрес</span>
              <em>{contacts.address}</em>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
