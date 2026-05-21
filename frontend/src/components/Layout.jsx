import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { getTranslation } from "../services/i18n";

const navSections = [
  {
    label: "Insights",
    links: [
      ["Business Overview", "/app/dashboard", "dashboard"],
      ["Popular Dishes", "/app/popularity", "popularity"],
      ["Smart Suggestions", "/app/recommendations", "recommendations"]
    ]
  },
  {
    label: "Management",
    links: [
      ["Manage Menu", "/app/menu", "menu"],
      ["Track Orders", "/app/orders", "orders"],
      ["Recipe Costs", "/app/recipes", "recipes"],
      ["Kitchen Display", "/app/kitchen", "kitchen"],
      ["Stock Inventory", "/app/inventory", "inventory"],
      ["Staff Performance", "/app/staff", "staff"]
    ]
  },
  {
    label: "Reports",
    links: [
      ["Sales Reports", "/app/reports", "reports"],
      ["My Profile", "/app/profile", "profile"]
    ]
  }
];

export default function Layout({ user, lang, setLang }) {
  const t = (key) => getTranslation(lang, key);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 768);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const notifications = [
    { id: 1, type: 'warning', text: 'Low Stock: Wagyu Beef is below 15%', time: '2m ago' },
    { id: 2, type: 'success', text: 'New Record: Highest daily revenue achieved!', time: '1h ago' },
    { id: 3, type: 'info', text: 'Intelligence Hook: 5 new suggestions generated', time: '3h ago' }
  ];

  const handleLogout = () => {
    localStorage.removeItem("menuminds_token");
    localStorage.removeItem("menuminds_profile");
    window.location.href = "/login";
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }, 100);
    
    // Auto-close sidebar on mobile after navigation
    if (window.innerWidth <= 768) {
      setIsSidebarOpen(false);
    }
    
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="app-container" style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* Mobile Overlay */}
      {isSidebarOpen && window.innerWidth <= 768 && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 90 }}
        />
      )}

      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`} style={{ 
        position: window.innerWidth <= 768 ? 'fixed' : 'relative',
        width: isSidebarOpen ? '320px' : '0',
        background: 'rgba(10, 10, 10, 0.95)',
        borderRight: '1px solid var(--border)',
        padding: isSidebarOpen ? '48px 24px' : '0',
        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        overflowX: 'hidden',
        overflowY: isSidebarOpen ? 'auto' : 'hidden',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 100,
        height: '100vh',
        backdropFilter: 'blur(20px)',
        transform: isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)'
      }}>
        <div style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 className="gold" style={{ fontSize: '2rem', fontWeight: '900', letterSpacing: '-0.02em', margin: 0 }}>MenuMinds</h1>
            <p className="muted" style={{ fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.2em', marginTop: '4px' }}>EXECUTIVE SUITE</p>
          </div>
          {window.innerWidth <= 768 && (
            <button onClick={() => setIsSidebarOpen(false)} style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: '1.5rem' }}>✕</button>
          )}
        </div>

        <nav style={{ flex: 1 }}>
          {navSections.map(section => (
            <div key={section.label} style={{ marginBottom: '40px' }}>
              <div className="nav-label" style={{ marginBottom: '16px', opacity: 0.5 }}>{section.label}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {section.links.map(([label, path, tKey]) => (
                  <li key={path} style={{ marginBottom: '8px' }}>
                    <NavLink 
                      to={path} 
                      className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                      style={{ 
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '12px',
                        fontSize: '0.95rem',
                        fontWeight: '600',
                        color: 'var(--muted)',
                        textDecoration: 'none',
                        transition: 'all 0.2s ease',
                        textAlign: lang === 'ur' ? 'right' : 'left'
                      }}
                    >
                      {t(tKey)}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="btn btn-outline" 
          style={{ width: '100%', padding: '14px', fontSize: '0.9rem', color: '#ff4d4d', borderColor: 'rgba(255, 77, 77, 0.2)' }}
        >
          Sign Out
        </button>
      </aside>

      <main style={{ flex: 1, height: '100vh', overflowY: 'auto', position: 'relative' }} className="custom-scroll">
        <header style={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 50, 
          display: 'flex', 
          justifyContent: 'flex-end', 
          gap: '12px', 
          padding: window.innerWidth <= 768 ? '16px 20px' : '32px 80px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(5, 6, 8, 0.8)',
          backdropFilter: 'blur(12px)',
          alignItems: 'center'
        }}>
          {/* Hamburger Menu */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{ 
              marginRight: 'auto', 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--accent)', 
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer'
            }}
          >
            ☰
          </button>

          <div style={{ display: window.innerWidth <= 768 ? 'none' : 'flex', gap: '8px', background: 'rgba(255,255,255,0.05)', padding: '4px', borderRadius: '12px', marginRight: '16px' }}>
            <button 
              onClick={() => { setLang('en'); localStorage.setItem("menuminds_lang", 'en'); }}
              style={{ padding: '6px 12px', borderRadius: '8px', background: lang === 'en' ? 'var(--accent)' : 'transparent', color: lang === 'en' ? '#000' : '#fff', border: 'none', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer' }}
            >
              EN
            </button>
            <button 
              onClick={() => { setLang('ur'); localStorage.setItem("menuminds_lang", 'ur'); }}
              style={{ padding: '6px 12px', borderRadius: '8px', background: lang === 'ur' ? 'var(--accent)' : 'transparent', color: lang === 'ur' ? '#000' : '#fff', border: 'none', fontSize: '0.75rem', fontWeight: '800', cursor: 'pointer' }}
            >
              اردو
            </button>
          </div>
          
          <div style={{ position: 'relative' }}>
            <button 
              className="btn btn-outline" 
              style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%', position: 'relative' }}
              onClick={() => setShowNotifications(!showNotifications)}
            >
              🔔
            </button>

            {showNotifications && (
              <div className="panel reveal visible" style={{ 
                position: 'absolute', 
                top: '50px', 
                right: 0, 
                width: '280px', 
                padding: '20px', 
                zIndex: 200, 
                boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
                border: '1px solid var(--accent)',
                background: 'var(--bg)'
              }}>
                <h4 className="gold" style={{ margin: '0 0 16px 0' }}>Notifications</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: '8px' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: '600' }}>{n.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/app/profile" className="btn btn-gold" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '0 16px', height: '40px' }}>
            <span style={{ fontSize: '0.75rem', maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name || 'Admin'}
            </span>
          </NavLink>
        </header>

        <div style={{ padding: window.innerWidth <= 768 ? '24px 20px 80px' : '0 80px 80px', animation: 'fadeIn 0.6s ease-out' }}>
          <Outlet />
        </div>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-scroll::-webkit-scrollbar { width: 10px; }
        .custom-scroll::-webkit-scrollbar-track { background: rgba(0,0,0,0.2); }
        .custom-scroll::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 10px; border: 2px solid var(--bg); }
        .sidebar { transform: none !important; }
        @media (max-width: 768px) {
          .sidebar.closed { transform: translateX(-100%) !important; width: 320px !important; }
          .sidebar.open { transform: translateX(0) !important; width: 320px !important; }
        }
      `}} />
    </div>
  );
}
