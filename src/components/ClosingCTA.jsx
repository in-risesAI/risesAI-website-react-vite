import { Link } from 'react-router-dom';

export default function ClosingCTA() {
  return (
    <section className="hl-cta">
      <div className="wrap">
        <h2>Photos and videos from these events are being added</h2>
        <p>We&apos;re building out a full media gallery — recordings, event photography and press clippings from each of these moments. In the meantime, reach out if you&apos;d like the details behind any story above.</p>
        <div className="cta-row">
          <Link className="btn btn-ghost" to="/#contact">Get in touch</Link>
          <Link className="btn" style={{ background: '#fff', color: 'var(--navy)' }} to="/#partners">Explore partnerships</Link>
        </div>
      </div>
    </section>
  );
}
