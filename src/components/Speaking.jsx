import { useInView } from '../hooks/useInView';

const topics = [
  {
    title: 'Servant Leadership in Action',
    desc: 'What leading without ego actually looks like in practice — and how it creates lasting organizational momentum.',
  },
  {
    title: 'Building Community Infrastructure',
    desc: 'Designing systems, programs, and partnerships that outlast any single leadership tenure.',
  },
  {
    title: 'Mentorship at Scale',
    desc: 'Moving from mentorship moments to mentorship movements — and the mindset shift required to get there.',
  },
  {
    title: 'Civic Engagement for the Next Generation',
    desc: 'How younger leaders can step into civic life with confidence, strategy, and a long-term perspective.',
  },
  {
    title: 'Technology as a Tool for Equity',
    desc: 'Harnessing technology not just for efficiency, but as a genuine instrument for expanding community opportunity.',
  },
  {
    title: 'Program Excellence in Mission-Driven Orgs',
    desc: 'Bringing the rigor of corporate program management into nonprofit and community organizations.',
  },
];

export function Speaking() {
  const [ref, inView] = useInView();

  return (
    <section id="speaking" className="section speaking-section">
      <div ref={ref} className={`reveal${inView ? ' visible' : ''}`}>
        <div className="speaking-header">
          <div>
            <p className="eyebrow">Speaking & Community Engagement</p>
            <h2 className="section-heading">
              Ideas worth<br />sharing.
            </h2>
          </div>
          <p className="speaking-intro">
            Daniel is available for keynotes, panel conversations, leadership
            workshops, and community forums. His speaking centers on leadership,
            mentorship, civic engagement, and the intersection of technology and
            community impact.
          </p>
        </div>

        <div className="speaking-grid">
          {topics.map((t) => (
            <article key={t.title} className="speaking-card">
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </article>
          ))}
        </div>

        <div className="speaking-cta">
          <h3>Invite Daniel to speak</h3>
          <p>
            For keynotes, panel invitations, leadership workshops, or community
            facilitation opportunities, reach out directly.
          </p>
          <a href="#connect" className="btn btn--primary">Speaking Inquiry</a>
        </div>
      </div>
    </section>
  );
}
