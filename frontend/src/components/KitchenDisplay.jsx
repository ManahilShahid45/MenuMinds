import { useState, useEffect } from "react";
import { fetchApi, postApi } from "../services/api";

export default function KitchenDisplay() {
  const [activeOrders, setActiveOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadActive = async () => {
    try {
      const orders = await fetchApi("/orders");
      // Filter for orders from the last hour or "Active" status if we had one
      // For now, just show the last 10 orders as "Active" for the demo
      setActiveOrders(orders.slice(0, 8));
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadActive();
    const interval = setInterval(loadActive, 10000); // Refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const completeOrder = (id) => {
    setActiveOrders(prev => prev.filter(o => o.id !== id));
    // In a real app, we would call an API to update status
  };

  return (
    <section className="reveal visible">
      <header style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="hero-tag">BACK OF HOUSE</div>
          <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Live Kitchen Display</h2>
          <p className="muted" style={{ fontSize: '1.2rem' }}>Real-time order orchestration and fulfillment.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="nav-label">ACTIVE TICKETS</div>
          <div className="gold" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{activeOrders.length}</div>
        </div>
      </header>

      {isLoading ? (
        <div className="panel" style={{ padding: '80px', textAlign: 'center' }}>
          <div className="nav-label">SYNCHRONIZING TICKETS...</div>
        </div>
      ) : activeOrders.length === 0 ? (
        <div className="panel" style={{ padding: '80px', textAlign: 'center' }}>
          <h3 className="gold" style={{ fontSize: '2rem', marginBottom: '16px' }}>Kitchen Clear</h3>
          <p className="muted">All orders have been fulfilled.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {activeOrders.map((order, idx) => (
            <article key={order.id} className="panel stagger" style={{ 
              padding: '0', 
              overflow: 'hidden', 
              border: idx < 2 ? '1px solid var(--accent)' : '1px solid var(--border)',
              animationDelay: `${idx * 0.1}s`
            }}>
              <div style={{ 
                background: idx < 2 ? 'rgba(200, 169, 107, 0.1)' : 'rgba(255,255,255,0.03)', 
                padding: '24px', 
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span className="nav-label" style={{ color: idx < 2 ? 'var(--accent)' : 'var(--muted)' }}>
                  TICKET #{order.id.toString().padStart(4, '0')}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', opacity: 0.5 }}>
                  {Math.floor(Math.random() * 15 + 2)} MIN AGO
                </span>
              </div>
              
              <div style={{ padding: '32px' }}>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{order.dish}</h3>
                <p className="muted" style={{ marginBottom: '32px' }}>Customer: {order.customer}</p>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                  <button 
                    onClick={() => completeOrder(order.id)}
                    className="btn btn-gold" 
                    style={{ flex: 1, padding: '16px' }}
                  >
                    COMPLETE
                  </button>
                  <button className="btn btn-outline" style={{ width: '54px', padding: 0 }}>
                    !
                  </button>
                </div>
              </div>
              
              {idx < 2 && (
                <div style={{ height: '4px', background: 'var(--accent)', width: '100%' }}>
                  <animate attributeName="width" from="0%" to="100%" dur="30s" />
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
