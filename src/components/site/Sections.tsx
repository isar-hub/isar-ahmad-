import type { CSSProperties } from 'react';
import { Brief } from './Brief';
import { email, jobs, projects, promises, rounds, services, skills, steps, tools } from './content';
import { Links } from './Links';
import { Phone } from './Phone';

export function Work(): React.ReactElement {
  return (
    <div id="work">
      {projects.map(({ name, look, screens, problem, did, result, links }) => (
        <section key={name} className={`film product ${look}`} data-film>
          <div className="stage">
            <h2>{name}</h2>
            <Phone className="back" src={screens[1].src} alt={screens[1].alt} />
            <Phone className="front" src={screens[0].src} alt={screens[0].alt} />
            <div className="tell">
              <p className="big">{problem}</p>
              <p>{did}</p>
              <p>{result}</p>
              <Links of={name} links={links} />
            </div>
          </div>
        </section>
      ))}
      <section className="film orvex" data-film>
        <div className="stage">
          <h2>Orvex</h2>
          <img className="screen far" src="/site/orvex-validation.webp" alt="ORVEX validation report, showing which checks a strategy passed" loading="lazy" decoding="async" />
          <img className="screen near" src="/site/orvex-journal.webp" alt="ORVEX trading journal with profit curve, drawdown and trade list" loading="lazy" decoding="async" />
          <div className="tell">
            <p className="big">The trading desk I designed and built. It takes a strategy from idea to order.</p>
            <p>
              12 modules, about 30,000 lines of Python and TypeScript, and 255 automated tests. Real orders are off
              by default, and its AI assistant can test strategies but cannot place an order.
            </p>
            <p className="note">Real screens, shown with demo trades.</p>
          </div>
        </div>
      </section>
      <a className="to-small" href="/small-projects/"><span>See my small projects</span><small>Apps and tools I have built since 2023</small></a>
    </div>
  );
}

/** One entry for each strategy test: true if it also made money on the years kept aside. */
const spread = (i: number): number => { const v = Math.sin(i * 91.7 + 3.1) * 9973; return v - Math.floor(v); };
const tests = rounds.flatMap(({ tests: n, passed }) => {
  const winners = new Set(Array.from({ length: n }, (_, i) => i).sort((a, b) => spread(a) - spread(b)).slice(0, passed));
  return Array.from({ length: n }, (_, i) => winners.has(i));
});

export function Trading(): React.ReactElement {
  return (
    <div id="trading">
      <section className="film record" data-film>
        <div className="stage">
          <div className="count">
            <h2><span>I tested <b>173</b> trading strategies</span><span>Only <b>45</b> passed</span></h2>
            <p>
              Each square is one test on Indian stock prices from 2010 to 2022. The ones that stay also made money,
              after costs, on 2023 to 2026, the years I had kept aside.
            </p>
          </div>
          <div className="wall" aria-hidden="true">
            {tests.map((won, i) => <i key={i} className={won ? 'won' : ''} style={{ '--d': (i * 37) % 60 } as CSSProperties} />)}
          </div>
        </div>
      </section>
      <section className="research">
        <ul className="rounds">
          {rounds.map(({ name, tests: n, passed }) => <li key={name}><strong>{passed} of {n}</strong>{name}</li>)}
        </ul>
        <p>These are tests on past prices, not trading profits. Passing once does not prove an idea will keep working.</p>
        <h3>How ORVEX takes an idea to an order</h3>
        <ol className="steps">
          {steps.map(({ title, text }) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
        </ol>
        <h3>More of my trading work</h3>
        <ul className="tools">
          {tools.map(({ name, text }) => <li key={name}><h4>{name}</h4><p>{text}</p></li>)}
        </ul>
      </section>
    </div>
  );
}

export function Experience(): React.ReactElement {
  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>
      {jobs.map(({ company, role, dates, points }) => (
        <article key={company}>
          <div><h3>{company}</h3><p>{role}</p><p>{dates}</p></div>
          <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
        </article>
      ))}
    </section>
  );
}

export function Services(): React.ReactElement {
  return (
    <section id="services" className="services">
      <h2>What I can build for you</h2>
      <ul className="offers">
        {services.map(({ title, text, proof }) => <li key={title}><h3>{title}</h3><p>{text}</p><p>{proof}</p></li>)}
      </ul>
      <div className="working">
        <img src="/site/desk.webp" alt="Drawing of Isar Ahmad at a desk, with a price chart on one screen and code on the other" loading="lazy" decoding="async" />
        <div>
          <h2>How I work</h2>
          <ul>{promises.map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul>
        </div>
      </div>
      <dl>{skills.map(({ area, items }) => <div key={area}><dt>{area}</dt><dd>{items}</dd></div>)}</dl>
    </section>
  );
}

export function Closing(): React.ReactElement {
  return (
    <footer id="contact" className="contact">
      <div>
        <h2>Tell me what you want to build</h2>
        <p>Write it in the phone, or email me directly. I am open to full-time roles and freelance projects.</p>
        <p><a href={`mailto:${email}`}>{email}</a></p>
        <p className="links">
          <a href="/isar-ahmad-resume.pdf" target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          <a href="https://www.linkedin.com/in/isar-ahmad24/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/isar-hub" target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </div>
      <Brief />
    </footer>
  );
}
