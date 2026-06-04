import dfLogo from '../assets/df-logo.png';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-logo"><img src={dfLogo} alt="Daniel Farr" /></span>
            <div>
              <p className="footer-name">Daniel Farr</p>
              <p className="footer-tagline">Builder. Strategist. Servant Leader.</p>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="footer-col-heading">Site</p>
              <nav>
                <a href="#about">About</a>
                <a href="#leadership">Leadership</a>
                <a href="#speaking">Speaking</a>
                <a href="#connect">Connect</a>
              </nav>
            </div>
            <div className="footer-col">
              <p className="footer-col-heading">Connect</p>
              <nav>
                <a
                  href="https://www.linkedin.com/in/daniel-farr-6331ba42/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/danielaustin___/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
                <a
                  href="https://emerging100atl.org/members/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Emerging 100
                </a>
              </nav>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Daniel Farr. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
