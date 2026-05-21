import { useState } from "react";
import { fetchApi } from "../services/api";

export default function AdminProfile({ user }) {
  const [profile, setProfile] = useState({ 
    ownerName: user?.ownerName || "", 
    restaurantName: user?.restaurantName || "",
    email: user?.email || ""
  });
  const [isSaving, setIsSaving] = useState(false);

  async function handleSave() {
    setIsSaving(true);
    try {
      const updated = await fetchApi("/auth/profile", {
        method: "PUT",
        body: JSON.stringify({
          ownerName: profile.ownerName,
          restaurantName: profile.restaurantName
        })
      });
      localStorage.setItem("menuminds_profile", JSON.stringify(updated));
      alert("Executive profile synchronized successfully.");
    } catch (err) {
      alert("Failed to synchronize profile.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px' }}>
        <div className="hero-tag">ADMINISTRATION</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Member Profile</h2>
        <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '800px' }}>
          Manage your executive identity and restaurant entity information. 
          These details are used across all generated reports and professional documentation.
        </p>
      </header>

      <div className="panel" style={{ maxWidth: '800px' }}>
        <h3 className="gold" style={{ fontSize: '1.5rem', marginBottom: '32px' }}>Account Details</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div>
            <div className="nav-label">OWNER DESIGNATION</div>
            <input 
              value={profile.ownerName}
              onChange={e => setProfile({...profile, ownerName: e.target.value})}
            />
          </div>
          <div>
            <div className="nav-label">RESTAURANT ENTITY</div>
            <input 
              value={profile.restaurantName}
              onChange={e => setProfile({...profile, restaurantName: e.target.value})}
            />
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <div className="nav-label">BUSINESS EMAIL</div>
            <input 
              disabled
              value={profile.email}
              style={{ opacity: 0.6, cursor: 'not-allowed' }}
            />
            <p className="muted" style={{ fontSize: '0.8rem', marginTop: '12px', fontStyle: 'italic' }}>
              Business email is locked to the primary registration and cannot be modified.
            </p>
          </div>
        </div>
        
        <div style={{ marginTop: '48px', borderTop: '1px solid var(--border)', paddingTop: '32px', display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-gold" onClick={handleSave} disabled={isSaving} style={{ padding: '16px 48px' }}>
            {isSaving ? "Synchronizing..." : "Synchronize Profile"}
          </button>
        </div>
      </div>
    </section>
  );
}
