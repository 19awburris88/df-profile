import { useInView } from '../hooks/useInView';

const emergingAreas = [
  'Presidential Leadership',
  'Strategic Planning',
  'Mentorship Programs',
  'Community Service',
  'Civic Partnerships',
  'Member Development',
  'Program Management',
  'Brand Growth',
  'Youth Leadership',
  'Organizational Excellence',
];

const professionalPillars = [
  {
    title: 'Program Management',
    text: 'Delivering complex, multi-stakeholder programs on time and on mission — from concept through execution and sustainable scale.',
  },
  {
    title: 'Team Leadership',
    text: 'Building high-performing teams grounded in trust, clarity, and a shared commitment to doing excellent work that matters.',
  },
  {
    title: 'Strategic Operations',
    text: 'Designing the systems and structures that allow organizations to scale impact without losing the soul of their mission.',
  },
];

export function Leadership() {
  const [ref1, inView1] = useInView();
  const [ref2, inView2] = useInView();

  return (
    <section id="leadership" className="section leadership-section">

      <div ref={ref1} className={`reveal${inView1 ? ' visible' : ''} emerging-feature`}>
        <div className="emerging-content">
          <p className="eyebrow">Emerging 100 of Atlanta</p>
          <h2 className="section-heading">
            Recognition rooted<br />in service.
          </h2>
          <p>
            The Emerging 100 of Atlanta is one of the city's most respected civic
            leadership organizations, bringing together professionals committed to
            mentorship, community advancement, and service. As its elected
            President, Daniel leads with a long-term vision for sustainable impact —
            building bridges between emerging leaders and the communities they serve.
          </p>
          <a
            href="https://emerging100atl.org/members/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--blue"
          >
            Learn About Emerging 100
          </a>
        </div>

        <div className="emerging-aside">
          <p className="eyebrow">Areas of Focus</p>
          <div className="pill-wrap">
            {emergingAreas.map((a) => (
              <span className="pill" key={a}>{a}</span>
            ))}
          </div>
        </div>
      </div>

      <div ref={ref2} className={`reveal${inView2 ? ' visible' : ''} pro-leadership`}>
        <div className="pro-header">
          <p className="eyebrow">Professional Leadership</p>
          <h2 className="section-heading">
            Built to execute<br />at every level.
          </h2>
        </div>
        <div className="pro-cards">
          {professionalPillars.map((item) => (
            <article key={item.title} className="pro-card">
              <div className="pro-card-accent" aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
