import { useInView } from '../hooks/useInView';

const milestones = [
  {
    period: '2025 — Present',
    title: 'President, Emerging 100 of Atlanta',
    desc: "Elected to serve as President of one of Atlanta's most respected civic organizations, leading a 2025–2027 presidential term focused on strategic growth, mentorship programming, and expanded community partnerships.",
  },
  {
    period: '2023 — Present',
    title: 'Senior Program Manager',
    desc: 'Elevated to senior leadership, overseeing cross-sector programs at the intersection of technology, education, and community impact — driving results across multiple high-priority initiatives and cross-functional teams.',
  },
  {
    period: '2021',
    title: 'Member, Emerging 100 of Atlanta',
    desc: "Selected as a member of Atlanta's premier civic leadership organization, joining a community of professionals dedicated to mentorship, service, and civic engagement.",
  },
  {
    period: '2019',
    title: 'MBA — Business & Leadership',
    desc: 'Completed graduate business education with a focus on leadership, strategy, and organizational management — combining academic rigor with real-world program leadership experience.',
  },
  {
    period: '2014',
    title: 'Career Launch in Technology & Community',
    desc: 'Began a career dedicated to using technology as a tool for positive community change, anchored in Atlanta and driven by a belief in the power of purposeful, people-centered leadership.',
  },
];

export function Timeline() {
  const [ref, inView] = useInView(0.08);

  return (
    <section className="section timeline-section">
      <div ref={ref} className={`reveal${inView ? ' visible' : ''}`}>
        <p className="eyebrow">Leadership Timeline</p>
        <h2 className="section-heading">A decade of building.</h2>

        <div className="timeline">
          {milestones.map((m) => (
            <div key={m.period} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-body">
                <span className="timeline-period">{m.period}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
