import { useState } from "react";

export default function RecommendationEngine({ items }) {
  const [applied, setApplied] = useState({});

  const handleExecute = (id, title) => {
    setApplied(prev => ({ ...prev, [id]: true }));
  };
  const getImpactColor = (impact) => {
    switch (impact) {
      case 'CRITICAL': return '#ff4d4d';
      case 'HIGH': return 'var(--accent)';
      case 'MEDIUM': return '#e0c58e';
      default: return '#666';
    }
  };

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px' }}>
        <div className="hero-tag">SMART SYSTEM</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Smart Suggestions</h2>
        <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '800px' }}>
          Useful tips generated from your restaurant data. 
          These suggestions help you improve sales and reduce costs.
        </p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {items.length === 0 ? (
          <article className="panel" style={{ padding: '80px', textAlign: 'center' }}>
            <h3 className="gold" style={{ fontSize: '1.8rem', marginBottom: '16px' }}>All Good!</h3>
            <p className="muted" style={{ fontSize: '1.1rem' }}>Everything looks great. No suggestions needed at this time.</p>
          </article>
        ) : (
          items.map((rec, i) => (
            <article key={i} className="panel stagger" style={{ 
              display: 'flex', gap: '32px', alignItems: 'center', padding: '32px 48px',
              border: applied[i] ? '1px solid var(--success)' : '1px solid var(--border)'
            }}>
              <div 
                style={{ 
                  width: '56px', height: '56px', borderRadius: '16px', background: 'rgba(255, 255, 255, 0.03)', 
                  display: 'grid', placeItems: 'center', color: applied[i] ? 'var(--success)' : getImpactColor(rec.impact), fontSize: '1.6rem', fontWeight: '900',
                  border: `1px solid ${applied[i] ? 'var(--success)' : getImpactColor(rec.impact)}44`, flexShrink: 0
                }}
              >
                {applied[i] ? '✓' : (rec.type?.[0] || 'Σ')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <div className="nav-label">{rec.type} DIRECTIVE</div>
                  {applied[i] ? (
                    <span className="success-text" style={{ fontSize: '0.7rem', fontWeight: '800' }}>STRATEGY ACTIVATED</span>
                  ) : (
                    <span style={{ fontSize: '0.65rem', padding: '2px 8px', borderRadius: '4px', border: `1px solid ${getImpactColor(rec.impact)}`, color: getImpactColor(rec.impact), fontWeight: 'bold' }}>
                      {rec.impact}
                    </span>
                  )}
                </div>
                <h3 style={{ fontSize: '1.4rem', margin: '0 0 8px 0' }}>{rec.title}</h3>
                <p className="muted" style={{ fontSize: '1rem', lineHeight: '1.6', margin: 0 }}>{rec.description}</p>
              </div>
              <button 
                className="btn btn-gold" 
                style={{ padding: '12px 24px', fontSize: '0.85rem', opacity: applied[i] ? 0.5 : 1 }}
                onClick={() => handleExecute(i, rec.title)}
                disabled={applied[i]}
              >
                {applied[i] ? "Applied" : "Execute"}
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
