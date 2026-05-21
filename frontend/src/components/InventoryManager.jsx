import { useState, useEffect } from "react";
import { fetchApi, postApi, putApi } from "../services/api";

export default function InventoryManager() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newItem, setNewItem] = useState({ name: "", stock: 0, unit: "kg", minStock: 5 });

  const loadInventory = async () => {
    try {
      const data = await fetchApi("/inventory");
      setItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadInventory(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const dataToSend = {
      ...newItem,
      stock: Number(newItem.stock),
      minStock: Number(newItem.minStock)
    };
    await postApi("/inventory", dataToSend);
    setNewItem({ name: "", stock: 0, unit: "kg", minStock: 5 });
    loadInventory();
  };

  const updateStock = async (id, newStock) => {
    await putApi(`/inventory/${id}`, { stock: Number(newStock) });
    loadInventory();
  };

  return (
    <section className="reveal visible">
      <header style={{ marginBottom: '48px' }}>
        <div className="hero-tag">OPERATIONS</div>
        <h2 className="gold" style={{ fontSize: '3rem', marginBottom: '12px' }}>Inventory Intelligence</h2>
        <p className="muted">Real-time stock tracking with automated low-stock detection.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px', alignItems: 'start' }}>
        <div className="panel" style={{ padding: '32px' }}>
          <div style={{ display: 'grid', gap: '20px' }}>
            {items.map(item => (
              <div key={item.id} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '20px', 
                background: 'rgba(255,255,255,0.02)', 
                borderRadius: '12px',
                border: item.stock <= item.minStock ? '1px solid rgba(218, 54, 51, 0.4)' : '1px solid var(--border)'
              }}>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{item.name}</h4>
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    Min Stock: {item.minStock} {item.unit}
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                  {item.stock <= item.minStock && (
                    <span className="error-text" style={{ fontSize: '0.75rem', fontWeight: '800' }}>⚠️ LOW STOCK</span>
                  )}
                  <div style={{ textAlign: 'right' }}>
                    <input 
                      type="number" 
                      value={item.stock} 
                      onChange={(e) => updateStock(item.id, e.target.value)}
                      style={{ width: '80px', textAlign: 'center', background: 'transparent', border: '1px solid var(--border)', borderRadius: '6px' }}
                    />
                    <span className="muted" style={{ marginLeft: '8px', fontSize: '0.8rem' }}>{item.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="panel" style={{ padding: '32px' }}>
          <h3 className="gold" style={{ marginBottom: '24px' }}>Add Supply</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gap: '16px' }}>
            <input 
              placeholder="Item Name (e.g. Wagyu Beef)" 
              value={newItem.name} 
              onChange={e => setNewItem({...newItem, name: e.target.value})}
              required 
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input 
                type="number" 
                placeholder="Initial Stock" 
                value={newItem.stock}
                onChange={e => setNewItem({...newItem, stock: e.target.value})}
              />
              <input 
                placeholder="Unit (kg, L)" 
                value={newItem.unit}
                onChange={e => setNewItem({...newItem, unit: e.target.value})}
              />
            </div>
            <button className="btn btn-gold" type="submit" style={{ width: '100%', marginTop: '12px' }}>Initialize Stock</button>
          </form>
        </aside>
      </div>
    </section>
  );
}
