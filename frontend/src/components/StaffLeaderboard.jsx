import { useState, useEffect } from "react";
import { fetchApi, postApi } from "../services/api";

export default function StaffLeaderboard() {
  const [staff, setStaff] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newStaff, setNewStaff] = useState({ name: "", role: "Chef" });

  const loadStaff = async () => {
    try {
      const data = await fetchApi("/staff");
      setStaff(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadStaff(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    const dataToSend = {
      ...newStaff,
      performance: 100 // Default for new staff
    };
    await postApi("/staff", dataToSend);
    setNewStaff({ name: "", role: "Chef" });
    loadStaff();
  };

  return (
    <section className="reveal visible">
      <header style={{ marginBottom: '48px' }}>
        <div className="hero-tag">HUMAN CAPITAL</div>
        <h2 className="gold" style={{ fontSize: '3rem', marginBottom: '12px' }}>Staff Intelligence</h2>
        <p className="muted">Performance metrics and organizational hierarchy.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px' }}>
        <div className="panel" style={{ padding: '32px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: '16px', color: 'var(--muted)', fontSize: '0.8rem' }}>NAME</th>
                <th style={{ padding: '16px', color: 'var(--muted)', fontSize: '0.8rem' }}>ROLE</th>
                <th style={{ padding: '16px', color: 'var(--muted)', fontSize: '0.8rem' }}>ORDERS HANDLED</th>
                <th style={{ padding: '16px', color: 'var(--muted)', fontSize: '0.8rem' }}>SCORE</th>
              </tr>
            </thead>
            <tbody>
              {staff.sort((a,b) => (b.orders?.length || 0) - (a.orders?.length || 0)).map(member => (
                <tr key={member.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.02)' }}>
                  <td style={{ padding: '20px', fontWeight: '700' }}>{member.name}</td>
                  <td style={{ padding: '20px' }}><span className="hero-tag" style={{ fontSize: '0.65rem' }}>{member.role}</span></td>
                  <td style={{ padding: '20px' }}>{member.orders?.length || 0}</td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', width: '60px' }}>
                        <div style={{ height: '100%', background: 'var(--accent)', width: `${Math.min(100, (member.orders?.length || 0) * 5)}%`, borderRadius: '2px' }}></div>
                      </div>
                      <span className="gold" style={{ fontSize: '0.8rem' }}>{member.performance}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <aside className="panel" style={{ padding: '32px' }}>
          <h3 className="gold" style={{ marginBottom: '24px' }}>Onboard Staff</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gap: '16px' }}>
            <input 
              placeholder="Full Name" 
              value={newStaff.name} 
              onChange={e => setNewStaff({...newStaff, name: e.target.value})}
              required 
            />
            <select 
              value={newStaff.role}
              onChange={e => setNewStaff({...newStaff, role: e.target.value})}
              style={{ padding: '12px', background: '#131822', color: '#fff', border: '1px solid var(--border)', borderRadius: '10px' }}
            >
              <option value="Chef">Executive Chef</option>
              <option value="Waiter">Service Staff</option>
              <option value="Manager">Operations Manager</option>
            </select>
            <button className="btn btn-gold" type="submit" style={{ width: '100%', marginTop: '12px' }}>Register Member</button>
          </form>
        </aside>
      </div>
    </section>
  );
}
