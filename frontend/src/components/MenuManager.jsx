import { useState } from "react";
import { postApi, fetchApi } from "../services/api";

export default function MenuManager({ items, onUpdate }) {
  const [newDish, setNewDish] = useState({ dish: "", category: "Main Course", price: "" });
  const [isDeploying, setIsDeploying] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newDish.dish || !newDish.price) return;
    setIsDeploying(true);
    try {
      await postApi("/menu", { ...newDish, price: Number(newDish.price) });
      setNewDish({ dish: "", category: "Main Course", price: "" });
      onUpdate();
    } catch (err) {
      console.error("Failed to add dish.");
    } finally {
      setIsDeploying(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Retire this item from the active menu?")) return;
    try {
      await fetchApi(`/menu/${id}`, { method: "DELETE" });
      onUpdate();
    } catch (err) {
      console.error("Failed to delete.");
    }
  };

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="hero-tag">OPERATIONS</div>
          <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Menu Orchestration</h2>
          <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
            Architect and refine your culinary offerings. Every entry here directly impacts 
            your strategic analytics and operational yield.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="nav-label">ACTIVE INVENTORY</div>
          <div className="gold" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{items.length}</div>
        </div>
      </header>

      <div className="panel" style={{ marginBottom: '48px' }}>
        <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '32px' }}>Deploy New Asset</h3>
        <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '24px' }}>
          <div>
            <div className="nav-label">DISH DESIGNATION</div>
            <input 
              placeholder="e.g. Braised Wagyu Short Rib" 
              value={newDish.dish} 
              onChange={e => setNewDish({...newDish, dish: e.target.value})}
              required
            />
          </div>
          <div>
            <div className="nav-label">CLASSIFICATION</div>
            <select 
              value={newDish.category}
              onChange={e => setNewDish({...newDish, category: e.target.value})}
            >
              <option>Appetizer</option>
              <option>Main Course</option>
              <option>Dessert</option>
              <option>Beverage</option>
              <option>Side Dish</option>
            </select>
          </div>
          <div>
            <div className="nav-label">MARKET VALUATION ($)</div>
            <input 
              type="number" 
              placeholder="0.00" 
              value={newDish.price} 
              onChange={e => setNewDish({...newDish, price: e.target.value})}
              required
            />
          </div>
          <div style={{ alignSelf: 'flex-end' }}>
            <button type="submit" className="btn btn-gold" disabled={isDeploying} style={{ padding: '16px 40px', height: '54px' }}>
              {isDeploying ? "Deploying..." : "Initialize Item"}
            </button>
          </div>
        </form>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {items.map((item) => (
          <article key={item.id} className="panel stagger" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
              <span className="hero-tag" style={{ margin: 0, fontSize: '0.65rem' }}>{item.category.toUpperCase()}</span>
              <span className="gold" style={{ fontWeight: '800', fontSize: '1.4rem' }}>${item.price}</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '32px', minHeight: '60px' }}>{item.dish}</h3>
            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
              <button className="btn btn-outline" style={{ flex: 1, fontSize: '0.85rem' }}>Modify</button>
              <button 
                onClick={() => handleDelete(item.id)}
                className="btn btn-outline"
                style={{ flex: 1, fontSize: '0.85rem', color: 'var(--danger)', borderColor: 'transparent' }}
              >
                Retire
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
