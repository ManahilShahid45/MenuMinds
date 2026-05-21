import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postApi } from "../services/api";

const csvTemplate = `dish,category,price,status
Truffle Risotto,Main Course,28,Active
Grilled Salmon,Main Course,34,Active
Saffron Pasta,Main Course,24,Active`;

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const required = ["dish", "category", "price", "status"];
  const missing = required.filter((col) => !headers.includes(col));
  if (missing.length) throw new Error(`Missing columns: ${missing.join(", ")}`);
  return lines.slice(1).filter(Boolean).map((line) => {
    const parts = line.split(",").map((p) => p.trim());
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = parts[idx] ?? "";
    });
    return obj;
  });
}

export default function Onboarding({ onUpdate }) {
  const [csvText, setCsvText] = useState(csvTemplate);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  async function upload() {
    setMessage("");
    setError("");
    setIsLoading(true);
    try {
      const items = parseCsv(csvText);
      const result = await postApi("/menu/upload", { items });
      setMessage(`${result.count} menu items synchronized successfully.`);
      if (onUpdate) await onUpdate();
      setTimeout(() => navigate("/app/dashboard"), 1200);
    } catch (err) {
      setError(err.message || "Initialization failed.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="reveal visible">
      <header style={{ marginBottom: '64px' }}>
        <div className="hero-tag">STEP 2 - SETUP</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Setup Your Menu</h2>
        <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '700px' }}>
          Upload your menu to start tracking your restaurant performance. 
          This will fill your dashboard with data and start tracking your sales.
        </p>
      </header>

      <div className="stats-grid" style={{ gridTemplateColumns: '1fr 1.2fr', gap: '40px', alignItems: 'start' }}>
        <div className="panel" style={{ height: '100%' }}>
          <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Data Format</h3>
          <p className="muted" style={{ marginBottom: '32px', lineHeight: '1.6' }}>
            To make sure the system works correctly, please follow this format for your menu.
          </p>
          
          <div style={{ marginBottom: '32px' }}>
            <div className="nav-label">REQUIRED COLUMNS</div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
              {["dish", "category", "price", "status"].map(h => (
                <span key={h} style={{ padding: '4px 12px', background: 'rgba(200, 169, 107, 0.1)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--accent)', fontWeight: '600' }}>
                  {h.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border)' }}>
            <div className="nav-label" style={{ marginBottom: '12px' }}>EXAMPLE</div>
            <pre style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)', fontFamily: 'monospace' }}>{csvTemplate}</pre>
          </div>
        </div>
        
        <div className="panel">
          <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Menu Input</h3>
          <textarea 
            value={csvText} 
            onChange={(e) => setCsvText(e.target.value)} 
            placeholder="Paste CSV data here..."
            style={{ height: '320px', marginBottom: '32px', fontFamily: 'monospace', fontSize: '0.95rem' }}
          />
          
          <button 
            className="btn btn-gold" 
            onClick={upload} 
            disabled={isLoading}
            style={{ width: '100%', padding: '18px', fontSize: '1.1rem' }}
          >
            {isLoading ? "Uploading Menu..." : "Finish Setup"}
          </button>
          
          {message && (
            <div style={{ marginTop: '24px', padding: '16px', borderRadius: '12px', background: 'rgba(46, 160, 67, 0.1)', border: '1px solid var(--success)', color: 'var(--success)', textAlign: 'center', fontWeight: '600' }}>
              {message}
            </div>
          )}
          
          {error && (
            <div style={{ marginTop: '24px', padding: '16px', borderRadius: '12px', background: 'rgba(248, 81, 73, 0.1)', border: '1px solid var(--danger)', color: 'var(--danger)', textAlign: 'center', fontWeight: '600' }}>
              {error}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
