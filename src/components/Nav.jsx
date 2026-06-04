import { useState, useEffect } from 'react';
import dfLogo from '../assets/df-logo.png';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-logo" aria-label="Daniel Farr home">
          <img src={dfLogo} alt="Daniel Farr" />
        </a>

        <nav
          className={`nav-links${open ? ' nav-links--open' : ''}`}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={close}>About</a>
          <a href="#leadership" onClick={close}>Leadership</a>
          <a href="#speaking" onClick={close}>Speaking</a>
          <a href="#connect" onClick={close}>Connect</a>
        </nav>

        <button
          className={`nav-burger${open ? ' nav-burger--open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
