import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import './ProjectDemos.css';

export function GameDemo() {
  const [collected, setCollected] = useState(0);

  return (
    <div className="demo demo-game">
      <div className="demo-toolbar">
        <span>Орбитальный сбор</span>
        <span className="demo-counter" aria-live="polite">Кристаллы {collected}/3</span>
      </div>
      <div className="game-world" data-progress={collected} aria-hidden="true">
        <div className="game-planet" />
        <div className="game-track" />
        {[1, 2, 3].map((orb) => (
          <span key={orb} className={collected >= orb ? 'game-orb is-collected' : 'game-orb'} />
        ))}
        <div className="game-avatar"><span key={collected} className={collected ? 'game-jump' : undefined} /></div>
      </div>
      <div className="demo-controls">
        <button className="btn btn-lime" type="button" onClick={() => setCollected(collected === 3 ? 0 : collected + 1)}>
          {collected === 3 ? <><RotateCcw /> Заново</> : <><ArrowUp /> Прыгнуть</>}
        </button>
      </div>
    </div>
  );
}

export function WebDemo() {
  const [compact, setCompact] = useState(false);

  return (
    <div className="demo demo-web">
      <div className="demo-toolbar"><span>Макет сайта</span></div>
      <div className="web-stage">
        <div className={compact ? 'web-mock is-compact' : 'web-mock'} aria-hidden="true">
          <div className="web-bar"><i /><i /><i /></div>
          <div className="web-mock-content">
            <strong>Найди<br />свою волну.</strong>
            <div className="web-mock-art" />
          </div>
          <div className="web-mock-cards"><i /><i /><i /></div>
        </div>
      </div>
      <div className="demo-controls" role="group" aria-label="Ширина макета">
        <button type="button" aria-pressed={!compact} onClick={() => setCompact(false)}>Компьютер</button>
        <button type="button" aria-pressed={compact} onClick={() => setCompact(true)}>Телефон</button>
      </div>
    </div>
  );
}

export function ModelDemo() {
  const [rotation, setRotation] = useState(0);
  const angle = ((rotation * 90) % 360 + 360) % 360;

  return (
    <div className="demo demo-model">
      <div className="demo-toolbar">
        <span>3D-модель</span><span className="demo-counter" aria-live="polite">{angle}°</span>
      </div>
      <div className="model-stage" aria-hidden="true">
        <div className="model-cube" style={{ transform: `rotateX(-23deg) rotateY(${32 + rotation * 90}deg)` }}>
          {Array.from({ length: 6 }, (_, side) => <span key={side} />)}
        </div>
      </div>
      <div className="demo-controls">
        <button className="demo-arrow" type="button" aria-label="Повернуть влево" onClick={() => setRotation((value) => value - 1)}><ArrowLeft /></button>
        <button className="demo-arrow" type="button" aria-label="Повернуть вправо" onClick={() => setRotation((value) => value + 1)}><ArrowRight /></button>
      </div>
    </div>
  );
}
