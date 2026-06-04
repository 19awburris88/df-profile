import { useInView } from '../hooks/useInView';

const pillars = [
  { label: 'Technology', desc: 'Program strategy across the tech sector' },
  { label: 'Education', desc: 'Developing pipelines and pathways' },
  { label: 'Nonprofit', desc: 'Mission-driven leadership and operations' },
  { label: 'Civic Leadership', desc: 'Serving Atlanta at the highest level' },
];

export function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" className="section about-section">
      <div ref={ref} className={`reveal${inView ? ' visible' : ''}`}>
        <p className="eyebrow">About Daniel</p>
        <h2 className="section-heading">
          Leading where purpose<br />meets execution.
        </h2>

        <div className="about-grid">
          <div className="about-bio">
            <p>
              Daniel Farr is a builder — of people, programs, partnerships, and
              communities. Rooted in Atlanta and driven by purpose, he has spent his
              career operating at the intersection of technology, nonprofit leadership,
              program management, and civic engagement.
            </p>
            <p>
              As a Senior Program Manager, Daniel has guided complex, high-stakes
              initiatives with precision and care — building the kind of
              cross-functional teams and systems that drive meaningful, lasting results.
              His work spans the technology sector, education, and the nonprofit space,
              reflecting a belief that the most important problems worth solving rarely
              stay in one lane.
            </p>
            <p>
              In 2025, Daniel was elected President of the Emerging 100 of Atlanta —
              one of the city's most respected civic organizations — beginning a
              presidential term defined by strategic growth, stronger community
              partnerships, and an expanded commitment to developing Atlanta's next
              generation of leaders.
            </p>
            <p>
              Daniel holds an MBA and brings both business rigor and human-centered
              thinking to every initiative he leads. He is known for his calm,
              intentional leadership style — the kind that earns trust, builds
              momentum, and creates space for others to rise.
            </p>
          </div>

          <div className="about-pillars">
            {pillars.map((p) => (
              <div key={p.label} className="pillar-card">
                <strong>{p.label}</strong>
                <span>{p.desc}</span>
              </div>
            ))}
            <blockquote className="about-quote">
              "A builder of people, programs, partnerships, and communities."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
