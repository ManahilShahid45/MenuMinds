import { useState } from "react";
import { postApi, deleteApi } from "../services/api";

export default function RecipeManager({ items, menu, onUpdate }) {
  const [selectedDish, setSelectedDish] = useState("");
  const [ingredients, setIngredients] = useState([{ name: "", quantity: "", cost: "" }]);
  const [isSaving, setIsSaving] = useState(false);

  const addIngredientRow = () => setIngredients([...ingredients, { name: "", quantity: "", cost: "" }]);
  
  const updateIngredient = (idx, field, val) => {
    const newIngs = [...ingredients];
    newIngs[idx][field] = val;
    setIngredients(newIngs);
  };

  const handleSave = async () => {
    if (!selectedDish || ingredients.some(i => !i.name)) {
      return;
    }
    setIsSaving(true);
    try {
      await postApi("/recipes", { dish: selectedDish, ingredients });
      setIngredients([{ name: "", quantity: "", cost: "" }]);
      setSelectedDish("");
      onUpdate();
    } catch (err) {
      console.error("Failed to save recipe.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteRecipe = async (id) => {
    if (!window.confirm("Are you sure you want to delete this recipe?")) return;
    try {
      await deleteApi(`/recipes/${id}`);
      onUpdate();
    } catch (err) {
      console.error("Failed to delete recipe");
    }
  };

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="hero-tag">BUSINESS</div>
          <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Recipe Costs</h2>
          <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
            Manage your ingredients and automatically calculate how much each dish costs to make.
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="nav-label">SAVED RECIPES</div>
          <div className="gold" style={{ fontSize: '2.5rem', fontWeight: '800' }}>{items.length}</div>
        </div>
      </header>

      <div className="panel" style={{ marginBottom: '48px' }}>
        <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '32px' }}>Add New Recipe</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <div className="nav-label">SELECT DISH</div>
            <select 
              value={selectedDish}
              onChange={e => setSelectedDish(e.target.value)}
              required
            >
              <option value="">Select a dish</option>
              {menu.map(m => <option key={m.id} value={m.dish}>{m.dish}</option>)}
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="nav-label">INGREDIENT LIST</div>
            {ingredients.map((ing, idx) => (
              <div key={idx} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '16px' }}>
                <input 
                  placeholder="Ingredient Name" 
                  value={ing.name}
                  onChange={e => updateIngredient(idx, 'name', e.target.value)}
                  required
                />
                <input 
                  placeholder="Amount (e.g. 200g)" 
                  value={ing.quantity}
                  onChange={e => updateIngredient(idx, 'quantity', e.target.value)}
                  required
                />
                <input 
                  type="number"
                  placeholder="Cost ($)" 
                  value={ing.cost}
                  onChange={e => updateIngredient(idx, 'cost', e.target.value)}
                />
              </div>
            ))}
          </div>
          
          <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
            <button onClick={addIngredientRow} className="btn btn-outline" style={{ flex: 1 }}>Add Ingredient</button>
            <button onClick={handleSave} className="btn btn-gold" disabled={isSaving} style={{ flex: 2 }}>
              {isSaving ? "Saving..." : "Save Recipe & Calculate Cost"}
            </button>
          </div>
        </div>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {items.map((recipe) => (
          <article key={recipe.id} className="panel stagger" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '1.5rem', minHeight: '60px', margin: 0 }}>{recipe.dish}</h3>
              <button 
                onClick={() => handleDeleteRecipe(recipe.id)}
                style={{ color: '#ff4d4d', fontSize: '0.7rem', cursor: 'pointer', background: 'none', border: 'none', padding: 0 }}
              >
                DELETE
              </button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border)', paddingTop: '24px', marginBottom: '16px' }}>
              <span className="hero-tag" style={{ margin: 0, fontSize: '0.65rem' }}>{(recipe.ingredients || []).length} INGREDIENTS</span>
              <div style={{ textAlign: 'right' }}>
                <div className="nav-label" style={{ fontSize: '0.6rem', marginBottom: '4px' }}>TOTAL COST</div>
                <div className="gold" style={{ fontSize: '1.4rem', fontWeight: '800' }}>${recipe.totalCost || '0'}</div>
              </div>
            </div>
            
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div className="nav-label" style={{ fontSize: '0.55rem', marginBottom: '8px' }}>INVENTORY STATUS</div>
              {(recipe.ingredients || []).slice(0, 2).map((ing, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '4px' }}>
                  <span className="muted">{ing.name}</span>
                  <span style={{ color: 'var(--success)', fontWeight: '700' }}>IN STOCK</span>
                </div>
              ))}
              {(recipe.ingredients || []).length > 2 && <div className="muted" style={{ fontSize: '0.6rem' }}>+ {(recipe.ingredients.length - 2)} more components...</div>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
