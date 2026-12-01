import { useState } from 'react';
import { About } from './components/About';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { IntroOverlay } from './components/IntroOverlay';
import { Navbar } from './components/Navbar';
import { PageIndicator } from './components/PageIndicator';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';

export function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered && <IntroOverlay onEnter={() => setEntered(true)} />}

      <div className="min-h-screen bg-cloud text-slate-ink">
        <Navbar />
        <PageIndicator />
        <main>
          <Hero entered={entered} />
          <About entered={entered} />
          <Projects entered={entered} />
          <Skills entered={entered} />
        </main>
        <ContactFooter entered={entered} />
      </div>
    </>
  );
}

export default App;
