import { useEffect, useRef } from 'react';

export function useHeroMotion(enabled: boolean) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!enabled || !hero) return;

    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const position = { x: 0, y: 0, scroll: 0 };
    const target = { x: 0, y: 0, scroll: 0 };
    let height = 1;
    let top = 0;
    let frame = 0;
    let lastTime = 0;

    function animate(time: number) {
      if (!hero) return;
      frame = 0;
      const amount = 1 - Math.exp(-Math.min(lastTime ? time - lastTime : 16, 50) / 105);
      lastTime = time;
      let moving = false;

      for (const axis of ['x', 'y', 'scroll'] as const) {
        const distance = target[axis] - position[axis];
        if (Math.abs(distance) < 0.035) {
          position[axis] = target[axis];
        } else {
          position[axis] += distance * amount;
          moving = true;
        }
        hero.style.setProperty(`--hero-${axis}`, `${position[axis].toFixed(2)}px`);
      }
      if (moving) schedule();
      else lastTime = 0;
    }

    function schedule() {
      if (!frame && motion.matches) frame = requestAnimationFrame(animate);
    }

    function onScroll() {
      if (window.scrollY > top + height) return;
      target.scroll = Math.max(0, Math.min(1, (window.scrollY - top) / height)) * 22;
      schedule();
    }

    function measure() {
      const bounds = hero?.getBoundingClientRect();
      if (!bounds) return;
      height = Math.max(1, bounds.height);
      top = bounds.top + window.scrollY;
      onScroll();
    }

    function onPointerMove(event: PointerEvent) {
      if (!motion.matches || !pointer.matches || event.pointerType !== 'mouse') return;
      const bounds = hero?.getBoundingClientRect();
      if (!bounds) return;
      target.x = (2 * (event.clientX - bounds.left) / bounds.width - 1) * 12;
      target.y = (2 * (event.clientY - bounds.top) / height - 1) * 8;
      schedule();
    }

    function onPointerLeave() {
      target.x = target.y = 0;
      schedule();
    }

    function updatePreference() {
      if (motion.matches) {
        measure();
        return;
      }
      cancelAnimationFrame(frame);
      frame = lastTime = 0;
      for (const axis of ['x', 'y', 'scroll'] as const) {
        position[axis] = target[axis] = 0;
        hero?.style.removeProperty(`--hero-${axis}`);
      }
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(hero);
    motion.addEventListener('change', updatePreference);
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      motion.removeEventListener('change', updatePreference);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      for (const axis of ['x', 'y', 'scroll']) hero.style.removeProperty(`--hero-${axis}`);
    };
  }, [enabled]);

  return ref;
}
