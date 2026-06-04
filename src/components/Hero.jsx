import dfHeadshot from '../assets/df-headshot.png';

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <p className="eyebrow">Atlanta Leadership · Community Impact · Strategy</p>
        <h1>
          Daniel<br />Farr
        </h1>
        <p className="hero-tagline">Builder. Strategist. Servant Leader.</p>
        <p className="hero-text">
          Leading initiatives that strengthen communities, develop leaders, and
          create meaningful impact across Atlanta and beyond.
        </p>
        <div className="hero-cta">
          <a href="#connect" className="btn btn--primary">Connect</a>
          <a href="#leadership" className="btn btn--ghost">View Leadership Work</a>
        </div>
      </div>

      <div className="hero-card">
        <div className="portrait-wrap">
          <img src={dfHeadshot} alt="Daniel Farr" className="portrait-img" />
        </div>
        <div className="hero-card-body">
          <h3>Daniel Farr, MBA</h3>
          <p className="hero-card-role">President, Emerging 100 of Atlanta</p>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>2025–2027</strong>
              <span>Presidential Term</span>
            </div>
            <div className="hero-stat">
              <strong>Atlanta</strong>
              <span>Community Focus</span>
            </div>
            <div className="hero-stat">
              <strong>MBA</strong>
              <span>Graduate Degree</span>
            </div>
            <div className="hero-stat">
              <strong>10+</strong>
              <span>Years of Impact</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
