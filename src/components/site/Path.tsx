/** The story: a pre-rendered walk up a path. Scrolling moves along it, and it slows down at each of the six stops. */
import { useEffect, useRef, useState } from 'react';
import { chapters } from './content';

const FRAMES = 120;
const LAST = chapters.length - 1;
const KEEP = 7; // decoded frames kept on each side of the current one, to save memory
const ease = (t: number): number => t * t * (3 - 2 * t);

export function Path(): React.ReactElement {
  const film = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const el = film.current, view = canvas.current, pen = view?.getContext('2d');
    if (!el || !view || !pen) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const set = window.matchMedia('(max-aspect-ratio: 1/1)').matches ? 'tall' : 'wide';
    const files: (Blob | undefined)[] = [];
    const ready = new Map<number, ImageBitmap>();
    const pending = new Set<number>();
    let at = -1, shown = -1, frame = 0, dead = false;

    const draw = (): void => {
      const want = Math.round((Math.max(0, at) / LAST) * (FRAMES - 1));
      let best = -1;
      for (const i of ready.keys()) if (best < 0 || Math.abs(i - want) < Math.abs(best - want)) best = i;
      if (best >= 0 && best !== shown) {
        const picture = ready.get(best)!;
        if (view.width !== picture.width) { view.width = picture.width; view.height = picture.height; }
        pen.drawImage(picture, 0, 0);
        shown = best;
      }
      for (let i = want - KEEP; i <= want + KEEP; i++) {
        const file = files[i];
        if (!file || ready.has(i) || pending.has(i)) continue;
        pending.add(i);
        void createImageBitmap(file).then((picture) => {
          pending.delete(i);
          if (dead) return picture.close();
          ready.set(i, picture);
          wake();
        });
      }
      for (const [i, picture] of ready) {
        if (Math.abs(i - want) > KEEP * 2 && i !== shown) { picture.close(); ready.delete(i); }
      }
    };

    const step = (): void => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight))) * LAST;
      const whole = Math.min(LAST - 1, Math.floor(raw));
      const goal = calm ? Math.round(raw) : whole + ease(raw - whole);
      at = at < 0 || calm || Math.abs(goal - at) < 0.002 ? goal : at + (goal - at) * 0.14;
      setStop(Math.round(at));
      draw();
      if (at !== goal) wake();
    };
    const wake = (): void => { if (!frame && !dead) frame = requestAnimationFrame(step); };

    const load = async (): Promise<void> => {
      // Coarse first, so there is a picture everywhere quickly; then the frames in between.
      const order = [8, 4, 2, 1].flatMap((gap) => Array.from({ length: Math.ceil(FRAMES / gap) }, (_, i) => i * gap));
      const queue = [...new Set([0, FRAMES - 1, ...order])];
      const worker = async (): Promise<void> => {
        for (let i = queue.shift(); i !== undefined && !dead; i = queue.shift()) {
          try {
            const answer = await fetch(`/site/path/${set}/${String(i).padStart(3, '0')}.webp`);
            if (answer.ok) { files[i] = await answer.blob(); wake(); }
          } catch { /* a missing frame is skipped; the nearest one is shown */ }
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    };
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { near.disconnect(); void load(); }
    }, { rootMargin: '200% 0px' });
    near.observe(el);
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
    return () => {
      dead = true;
      near.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      ready.forEach((picture) => picture.close());
    };
  }, []);

  return (
    <div id="story" className="story">
      <h2>From a stopwatch app to CTO in three years</h2>
      <section ref={film} className="walk" aria-label="My story">
        <div className="stage">
          <canvas ref={canvas} aria-hidden="true" />
          <ol>
            {chapters.map(({ when, title, text, link }, i) => (
              <li key={when} data-now={i === stop || undefined}><p className="when">{when}</p><h3>{title}</h3><p>{text}</p>
                {link && <a className="more" href={link[1]} target="_blank" rel="noopener noreferrer">{link[0]}</a>}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
