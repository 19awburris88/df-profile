import './index.css';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Leadership } from './components/Leadership';
import { Speaking } from './components/Speaking';
import { Instagram } from './components/Instagram';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const highlights = [
  'President, Emerging 100 of Atlanta',
  'Senior Program Manager',
  'Technology & Community Leader',
  'Atlanta Civic Engagement',
  'Mentorship & Leadership Development',
  'Nonprofit Strategy & Operations',
];

function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="strip" aria-hidden="true">
          <div className="strip-track">
            {[...highlights, ...highlights].map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
        </div>
        <About />
        <Leadership />
        <Speaking />
        <Instagram />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
