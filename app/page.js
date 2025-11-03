import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>EcoCycle Waste Management</h1>
        <p className="subtitle">Reliable pickups, smarter recycling, cleaner neighborhoods.</p>
        <div className="cta-row">
          <Link className="btn primary" href="/schedule-pickup">Schedule a Pickup</Link>
          <Link className="btn ghost" href="/recycling-guide">Recycling Guide</Link>
        </div>
      </div>
      <div className="cards">
        <article className="card">
          <h3>Residential & Commercial</h3>
          <p>Flexible waste and recycling services for homes, offices, and facilities.</p>
          <Link href="/services" className="link">Explore services ?</Link>
        </article>
        <article className="card">
          <h3>Bulk & E-waste</h3>
          <p>Book special pickups for appliances, furniture, and electronics.</p>
          <Link href="/schedule-pickup" className="link">Book a pickup ?</Link>
        </article>
        <article className="card">
          <h3>Education & Outreach</h3>
          <p>Reuse, reduce, recycle?learn how to sort right and cut landfill.</p>
          <Link href="/recycling-guide" className="link">Learn more ?</Link>
        </article>
      </div>
    </section>
  );
}
