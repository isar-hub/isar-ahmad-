/** film.ts — turns scrolling into one number (--p, 0 to 1) on every [data-film] block. CSS does the rest. Idle when the page is still. */
import { useEffect } from 'react';

const ease = (v: number): number => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t); };

export function useFilms(): void {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pull = calm ? 1 : 0.13;
    const films = Array.from(document.querySelectorAll<HTMLElement>('[data-film]'), (el) => ({ el, top: 0, run: 1, p: -1 }));
    const mouse = { x: 0, y: 0, toX: 0, toY: 0 };
    let frame = 0;

    const step = (): void => {
      let moving = false;
      for (const f of films) {
        // The last fifth of each film holds still, so the end state can be read.
        const raw = ease((window.scrollY - f.top) / (f.run * 0.8));
        // With animations off, the opening keeps its first state and the other scenes show their last.
        const goal = calm ? Number(f !== films[0]) : raw;
        if (f.p === goal) continue;
        f.p = f.p < 0 || Math.abs(goal - f.p) < 0.001 ? goal : f.p + (goal - f.p) * pull;
        f.el.style.setProperty('--p', f.p.toFixed(4));
        f.el.toggleAttribute('data-done', f.p > 0.3);
        if (f.p !== goal) moving = true;
      }
      if (mouse.x !== mouse.toX || mouse.y !== mouse.toY) {
        for (const [now, to] of [['x', 'toX'], ['y', 'toY']] as const) {
          mouse[now] = Math.abs(mouse[to] - mouse[now]) < 0.002 ? mouse[to] : mouse[now] + (mouse[to] - mouse[now]) * pull;
        }
        const first = films[0].el.style;
        first.setProperty('--mx', mouse.x.toFixed(3));
        first.setProperty('--my', mouse.y.toFixed(3));
        moving = true;
      }
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = (): void => { if (!frame) frame = requestAnimationFrame(step); };
    const measure = (): void => {
      for (const f of films) {
        f.top = f.el.getBoundingClientRect().top + window.scrollY;
        f.run = Math.max(1, f.el.offsetHeight - window.innerHeight);
      }
      wake();
    };
    const point = (e: PointerEvent): void => {
      if (window.scrollY > films[0].run) return;
      mouse.toX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.toY = (e.clientY / window.innerHeight) * 2 - 1;
      wake();
    };

    const watcher = new ResizeObserver(measure);
    watcher.observe(document.body);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', wake, { passive: true });
    if (!calm && window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', point, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('pointermove', point);
    };
  }, []);
}
