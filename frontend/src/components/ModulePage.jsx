export default function ModulePage({ title, description, items }) {
  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px' }}>
        <div className="hero-tag">OPERATIONAL MODULE</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>{title}</h2>
        <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '800px' }}>{description}</p>
      </header>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {items.map((item, i) => (
          <article key={i} className="panel stagger">
            <div className="nav-label" style={{ marginBottom: '16px' }}>MODULE METRIC</div>
            <h3 style={{ marginBottom: '16px', fontSize: '1.5rem' }}>{item.title}</h3>
            <p style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent)', margin: 0 }}>{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
