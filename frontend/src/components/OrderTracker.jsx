import { useState } from "react";
import { postApi, deleteApi } from "../services/api";

export default function OrderTracker({ items, menu, onUpdate }) {
  const [newOrder, setNewOrder] = useState({ customer: "", dish: "", total: "" });
  const [isLogging, setIsLogging] = useState(false);

  const handleAddOrder = async (e) => {
    e.preventDefault();
    if (!newOrder.customer || !newOrder.dish || !newOrder.total) return;
    setIsLogging(true);
    try {
      await postApi("/orders", { ...newOrder, amount: Number(newOrder.total) });
      setNewOrder({ customer: "", dish: "", total: "" });
      onUpdate();
    } catch (err) {
      console.error("Failed to record order.");
    } finally {
      setIsLogging(false);
    }
  };

  const handleDeleteOrder = async (id) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;
    try {
      await deleteApi(`/orders/${id}`);
      onUpdate();
    } catch (err) {
      console.error("Failed to delete order");
    }
  };

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="hero-tag">KITCHEN</div>
          <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Track Orders</h2>
          <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
            Keep track of your daily sales and customer orders. 
            All orders are saved automatically to show your performance.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="nav-label">TOTAL ORDERS</div>
          <div className="gold" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{items.length}</div>
        </div>
      </header>

      <div className="panel" style={{ marginBottom: '48px' }}>
        <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '32px' }}>New Order</h3>
        <form onSubmit={handleAddOrder} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.5fr 1fr auto', gap: '24px' }}>
          <div>
            <div className="nav-label">CUSTOMER NAME</div>
            <input 
              placeholder="e.g. John Doe" 
              value={newOrder.customer} 
              onChange={e => setNewOrder({...newOrder, customer: e.target.value})}
              required
            />
          </div>
          <div>
            <div className="nav-label">CHOOSE DISH</div>
            <select 
              value={newOrder.dish}
              onChange={e => setNewOrder({...newOrder, dish: e.target.value})}
              required
            >
              <option value="">Select Dish</option>
              {menu.map(m => <option key={m.id} value={m.dish}>{m.dish}</option>)}
            </select>
          </div>
          <div>
            <div className="nav-label">TOTAL PRICE ($)</div>
            <input 
              type="number" 
              placeholder="0.00" 
              value={newOrder.total} 
              onChange={e => setNewOrder({...newOrder, total: e.target.value})}
              required
            />
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <button type="submit" className="btn btn-gold" disabled={isLogging} style={{ padding: '16px 40px', height: '54px' }}>
              {isLogging ? "Saving..." : "Add Order"}
            </button>
          </div>
        </form>
      </div>

      <div>
        <div className="nav-label" style={{ marginBottom: '24px' }}>ORDER HISTORY</div>
        {items.length === 0 ? (
          <article className="panel" style={{ textAlign: 'center', padding: '64px' }}>
             <p className="muted" style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>No orders found for this period.</p>
          </article>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {items.slice().reverse().map((order) => (
              <article key={order.id} className="panel stagger" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <div style={{ color: 'var(--accent)', fontWeight: '800', fontSize: '0.8rem', opacity: 0.5, fontFamily: 'monospace' }}>#{order.id.toString().padStart(4, '0')}</div>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{order.customer}</div>
                    <div className="muted" style={{ fontSize: '0.85rem', marginTop: '4px' }}>{order.dish}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <div className="gold" style={{ fontWeight: '800', fontSize: '1.4rem' }}>${order.total || order.amount}</div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{order.date || new Date(order.timestamp).toLocaleDateString()}</div>
                    <button 
                      onClick={() => handleDeleteOrder(order.id)}
                      className="btn-text" 
                      style={{ color: '#ff4d4d', fontSize: '0.7rem', marginTop: '4px', cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
                    >
                      DELETE
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
