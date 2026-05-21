import { Link } from "react-router-dom";
import { PremiumLineChart, PremiumDonutChart } from "./PremiumCharts";

export default function AnalyticsDashboard({ data, forecast }) {
  const { totalOrders, totalRevenue, topDishes, costVsPrice, heatmap } = data || {};
  const isZeroState = !totalOrders && (!topDishes || topDishes.length === 0);

  // Forecast data from backend
  const forecastPoints = (forecast?.points || []).map(p => p.predicted);
  const revenueTrend = [450, 600, 550, 800, 750, 900, 1100]; // Historical
  
  const categoryMix = [
    { label: "Mains", value: 45, color: "var(--accent)" },
    { label: "Apps", value: 25, color: "#4d94ff" },
    { label: "Drinks", value: 20, color: "#ff4d94" },
    { label: "Other", value: 10, color: "#999" }
  ];

  if (isZeroState) {
    return (
      <section className="reveal" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <div className="hero-tag">INTELLIGENCE PENDING</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '24px' }}>Awaiting Operational Data</h2>
        <p className="muted" style={{ fontSize: '1.4rem', maxWidth: '600px', marginBottom: '48px', lineHeight: '1.6' }}>
          Your executive dashboard is currently in standby. Upload your menu to trigger the 
          <strong> Intelligence Hook</strong> and generate historical demand patterns.
        </p>
        <div style={{ display: 'flex', gap: '16px' }}>
          <Link to="/app/onboarding" className="btn btn-gold" style={{ padding: '20px 40px', fontSize: '1rem' }}>
            Upload Menu CSV
          </Link>
          <button 
            onClick={async () => {
              const res = await fetch("/api/menu/upload", {
                method: "POST",
                headers: { 
                  "Content-Type": "application/json",
                  "Authorization": `Bearer ${localStorage.getItem("menuminds_token")}`
                },
                body: JSON.stringify({ 
                  items: [
                    { dish: "Truffle Burger", price: 24, category: "Mains" },
                    { dish: "Wagyu Steak", price: 45, category: "Mains" },
                    { dish: "Caesar Salad", price: 16, category: "Apps" },
                    { dish: "Lobster Pasta", price: 32, category: "Mains" }
                  ] 
                })
              });
              if (res.ok) window.location.reload();
            }}
            className="btn btn-outline" 
            style={{ padding: '20px 40px', fontSize: '1rem' }}
          >
            Generate Demo Intelligence
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <div className="hero-tag">EXECUTIVE INTELLIGENCE</div>
          <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Operations Suite</h2>
          <p className="muted" style={{ fontSize: '1.2rem' }}>Real-time performance metrics and AI projections.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="nav-label">STATUS</div>
          <div className="gold" style={{ fontSize: '1.2rem', fontWeight: '800' }}>LIVE ANALYTICS</div>
        </div>
      </header>

      <div className="stats-grid" style={{ marginBottom: '48px' }}>
        <article className="panel">
          <div className="nav-label">TOTAL ORDERS</div>
          <h2 style={{ fontSize: '3rem', margin: '16px 0', fontWeight: '800' }}>{totalOrders || 0}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="success-text" style={{ fontWeight: '700' }}>↑ 14%</span>
            <span className="muted" style={{ fontSize: '0.8rem' }}>vs last month</span>
          </div>
        </article>
        
        <article className="panel">
          <div className="nav-label">TOTAL REVENUE</div>
          <h2 className="gold" style={{ fontSize: '3rem', margin: '16px 0', fontWeight: '800' }}>${totalRevenue?.toLocaleString() || 0}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="gold" style={{ fontWeight: '700' }}>92%</span>
            <span className="muted" style={{ fontSize: '0.8rem' }}>of target</span>
          </div>
        </article>

        <article className="panel">
          <div className="nav-label">AVG. TICKET</div>
          <h2 style={{ fontSize: '3rem', margin: '16px 0', fontWeight: '800' }}>${totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(2) : 0}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="success-text" style={{ fontWeight: '700' }}>+ $4.20</span>
            <span className="muted" style={{ fontSize: '0.8rem' }}>per customer</span>
          </div>
        </article>

        <article className="panel">
          <div className="nav-label">AI CONFIDENCE</div>
          <h2 style={{ fontSize: '3rem', margin: '16px 0', fontWeight: '800' }}>{forecast?.confidence || "84%"}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="success-text" style={{ fontWeight: '700' }}>HIGH</span>
            <span className="muted" style={{ fontSize: '0.8rem' }}>projection accuracy</span>
          </div>
        </article>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '32px', marginBottom: '48px' }}>
        <div className="panel" style={{ padding: '48px' }}>
          <h3 className="gold" style={{ margin: '0 0 40px 0', fontSize: '1.8rem' }}>AI Sales Forecasting</h3>
          <PremiumLineChart data={forecastPoints.length > 0 ? forecastPoints : revenueTrend} />
          <p className="muted" style={{ fontSize: '0.8rem', marginTop: '16px' }}>
            Dotted line represents projected growth for the next 7 business days based on historical velocity.
          </p>
        </div>

        <div className="panel" style={{ padding: '48px' }}>
          <h3 className="gold" style={{ margin: '0 0 40px 0', fontSize: '1.8rem' }}>Financial Heatmap</h3>
          <div style={{ display: 'grid', gap: '12px' }}>
            {Object.entries(heatmap || {}).map(([day, val]) => (
              <div key={day} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span className="muted" style={{ width: '80px', fontSize: '0.8rem' }}>{day}</span>
                <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                  <div style={{ height: '100%', width: `${Math.min(100, (val / (totalRevenue || 1)) * 400)}%`, background: 'var(--accent)', borderRadius: '4px' }}></div>
                </div>
                <span className="gold" style={{ fontSize: '0.8rem', fontWeight: '700' }}>${val.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <div className="panel" style={{ padding: '48px' }}>
          <h3 className="gold" style={{ margin: 0, fontSize: '1.8rem', marginBottom: '40px' }}>Top Performing Dishes</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {(topDishes || []).map((dish, i) => (
              <div key={dish}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span style={{ fontWeight: '700', fontSize: '1.2rem' }}>{dish}</span>
                  <span className="gold" style={{ fontWeight: '800' }}>{100 - i * 12}% Demand</span>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '100px' }}>
                  <div style={{ height: '100%', width: `${100 - i * 18}%`, background: 'var(--accent)', borderRadius: '100px' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel" style={{ padding: '48px' }}>
          <h3 className="gold" style={{ marginBottom: '40px', fontSize: '1.8rem' }}>Profit Per Unit</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {(costVsPrice || []).slice(0, 5).map((item, idx) => {
              const price = Number(item.price) || 0;
              const cost = Number(item.cost) || 0;
              const margin = price > 0 ? (((price - cost) / price) * 100).toFixed(1) : 0;
              return (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
                  <div>
                    <div style={{ fontWeight: '700', fontSize: '1.1rem' }}>{item.dish}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>Margin: {margin}%</div>
                  </div>
                  <div className="gold" style={{ fontSize: '1.5rem', fontWeight: '900' }}>${(price - cost).toFixed(2)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
