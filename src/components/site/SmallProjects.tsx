import { email, smallProjects } from './content';
import { Phone } from './Phone';

export function SmallProjects(): React.ReactElement {
  return (
    <div className="site small">
      <header>
        <nav aria-label="Site"><a href="/">Isar Ahmad</a><a href="/#work">Main work</a><a href="/#contact">Contact</a></nav>
        <h1>Small projects</h1>
        <p>Apps and tools I built while learning, for jobs and for myself. My main work is on the <a href="/#work">home page</a>.</p>
      </header>
      <main>
        <section className="band yapshap">
          <div>
            <h2>YapShap</h2>
            <p className="big">Talk to strangers and stay anonymous.</p>
            <p>A chat website where people can start as a guest and get matched with someone new. Built in 2026 with React, TypeScript and Firebase.</p>
            <a className="more" href="https://chitchat-frontend-pi.vercel.app" target="_blank" rel="noopener noreferrer">Open YapShap</a>
          </div>
          <img className="screen" src="/site/yapshap.webp" alt="YapShap start page" decoding="async" />
        </section>
        <section className="band imagine">
          <div>
            <h2>Imagine</h2>
            <p className="big">Stock and sales for a refurbished phone shop.</p>
            <p>An Android app for the company, with barcode scanning, stock, billing and sales charts, and a Flutter app for its retailers. Built in 2024 and 2025 at Redcat.</p>
          </div>
          <Phone src="/site/imagine.webp" alt="Imagine app dashboard design with stock and sales charts" />
        </section>
        <ul className="index">
          {smallProjects.map(({ name, year, text, made, href }) => (
            <li key={name}>
              <h2>{name}</h2>
              <div>
                <p>{text}</p>
                <p>{year}. {made}.</p>
                {href && <a className="more" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name}: code on GitHub`}>Code on GitHub</a>}
              </div>
            </li>
          ))}
        </ul>
      </main>
      <footer>
        <h2>Want something built?</h2>
        <a className="button" href={`mailto:${email}?subject=Project%20enquiry`}>Email me about a project</a>
      </footer>
    </div>
  );
}
