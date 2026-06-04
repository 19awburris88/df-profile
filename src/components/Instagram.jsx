import { useEffect } from 'react';
import { useInView } from '../hooks/useInView';

/*
  INSTAGRAM FEED SETUP (Behold.so — free tier, no backend needed)
  ---------------------------------------------------------------
  1. Go to https://behold.so and create a free account
  2. Connect @danielaustin___ and create a feed
  3. Copy your Feed ID from the dashboard
  4. Replace "YOUR-FEED-ID" below with that ID
  5. The grid below will be replaced by the live feed automatically
*/
const BEHOLD_FEED_ID = 'YOUR-FEED-ID';
const INSTAGRAM_URL = 'https://www.instagram.com/danielaustin___/';

// Placeholder tiles shown until the live feed is connected
const TILE_GRADIENTS = [
  'linear-gradient(135deg, #0d1a30 0%, #0A1F5D 100%)',
  'linear-gradient(210deg, #060d1b 0%, #0d1a30 100%)',
  'linear-gradient(45deg,  #0A1F5D 0%, #1E5BBF 60%, #0d1627 100%)',
  'linear-gradient(300deg, #060d1b 0%, #0A1F5D 80%)',
  'linear-gradient(180deg, #0d1a30 0%, #1a2d50 100%)',
  'linear-gradient(270deg, #0A1F5D 0%, #060d1b 100%)',
  'linear-gradient(90deg,  #060d1b 0%, #0d1a30 100%)',
  'linear-gradient(315deg, #0d1a30 0%, #0A1F5D 100%)',
  'linear-gradient(150deg, #1E5BBF 0%, #060d1b 100%)',
];

function IgIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const isPlaceholder = BEHOLD_FEED_ID === 'YOUR-FEED-ID';

export function Instagram() {
  const [ref, inView] = useInView();

  useEffect(() => {
    if (isPlaceholder) return;
    const script = document.createElement('script');
    script.src = 'https://w.behold.so/widget.js';
    script.type = 'module';
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  return (
    <section className="section instagram-section">
      <div ref={ref} className={`reveal${inView ? ' visible' : ''}`}>
        <div className="instagram-header">
          <div>
            <p className="eyebrow">Follow Along</p>
            <h2 className="section-heading">
              On the ground<br />in Atlanta.
            </h2>
          </div>
          <p className="instagram-intro">
            Events, community moments, and leadership in action — follow{' '}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @danielaustin___
            </a>{' '}
            for the full picture.
          </p>
        </div>

        <div className="instagram-feed-wrap">
          {isPlaceholder ? (
            // Placeholder grid — replace by wiring in the Behold feed ID above
            <div className="instagram-grid instagram-grid--placeholder">
              {TILE_GRADIENTS.map((bg, i) => (
                <a
                  key={i}
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-tile"
                  aria-label="View on Instagram"
                  style={{ '--bg': bg }}
                >
                  <span className="ig-tile-hover"><IgIcon /></span>
                </a>
              ))}
            </div>
          ) : (
            // Live Behold feed — active once BEHOLD_FEED_ID is set
            <behold-widget feed-id={BEHOLD_FEED_ID} />
          )}
        </div>

        <div className="instagram-cta">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            <IgIcon />
            Follow @danielaustin___
          </a>
        </div>
      </div>
    </section>
  );
}
