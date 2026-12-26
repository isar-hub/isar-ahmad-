import { email } from './content';
import { Phone } from './Phone';

export function Hero(): React.ReactElement {
  return (
    <header className="film hero" id="top" data-film>
      <div className="stage">
        <div className="paper" />
        <h1 aria-label="Isar Ahmad"><span aria-hidden="true">Isar</span><span aria-hidden="true">Ahmad</span></h1>
        <div className="me"><img src="/site/isar.webp" alt="Portrait of Isar Ahmad" width={1700} height={1923} fetchPriority="high" /></div>
        <Phone src="/site/omnimarketx.webp" alt="OmniMarketX running on a phone" eager />
        <div className="say">
          <p>I build trading platforms, real&#8209;time systems and complete apps, from first idea to live users.</p>
          <a className="button" href={`mailto:${email}?subject=Project%20enquiry`}>Email me about a project</a>
        </div>
        <div className="job">
          <h2>OmniMarketX</h2>
          <p>I am CTO of this prediction&#8209;market platform. I led it from first version to public launch.</p>
          <a className="more" href="https://www.omnimarketx.com" target="_blank" rel="noopener noreferrer">Visit OmniMarketX</a>
        </div>
        <nav aria-label="Sections">
          <a href="#top">Isar Ahmad</a>
          <a href="#work">Work</a>
          <a href="#trading">Trading</a>
          <a href="#story">Story</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
