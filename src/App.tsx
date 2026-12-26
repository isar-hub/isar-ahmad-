/** App.tsx — Isar Ahmad's portfolio for clients and hiring managers. Text lives in components/site/content.ts. */
import { useFilms } from '@/components/site/film';
import { Hero } from '@/components/site/Hero';
import { Path } from '@/components/site/Path';
import { Closing, Experience, Services, Trading, Work } from '@/components/site/Sections';
import '@/components/site/site.css';

function App(): React.ReactElement {
  useFilms();
  return (
    <div className="site">
      <Hero />
      <main>
        <Work />
        <Trading />
        <Path />
        <Experience />
        <Services />
      </main>
      <Closing />
    </div>
  );
}

export default App;
