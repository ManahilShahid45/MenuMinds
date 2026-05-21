export default function ReportExporter({ data }) {
  const { performance, profitability } = data || {};

  const handleExportCSV = (reportData, fileName) => {
    if (!reportData || reportData.length === 0) return;
    
    const headers = Object.keys(reportData[0]).join(",");
    const rows = reportData.map(row => Object.values(row).join(",")).join("\n");
    const csvContent = `data:text/csv;charset=utf-8,${headers}\n${rows}`;
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${fileName}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="reveal">
      <header style={{ marginBottom: '64px' }}>
        <div className="hero-tag">REPORTS</div>
        <h2 className="gold" style={{ fontSize: '3.5rem', marginBottom: '16px' }}>Business Reports</h2>
        <p className="muted" style={{ fontSize: '1.2rem', maxWidth: '800px' }}>
          View and download reports about your restaurant performance. 
          Our system summarizes your sales and costs into easy-to-read tables.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '48px' }}>
        <article className="panel stagger" style={{ padding: '40px' }}>
          <div className="nav-label" style={{ marginBottom: '16px' }}>SALES</div>
          <h3 className="gold" style={{ fontSize: '1.8rem', marginBottom: '24px' }}>Dish Performance</h3>
          
          <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '32px' }}>
            <table style={{ width: '100%', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ color: 'var(--accent)' }}>
                  <th>DISH</th>
                  <th>SALES</th>
                  <th>REVENUE</th>
                </tr>
              </thead>
              <tbody>
                {(performance || []).map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '12px 0' }}>{item.dish}</td>
                    <td>{item.salesCount}</td>
                    <td className="gold">${item.revenue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <button 
            onClick={() => handleExportCSV(performance, "Dish_Performance")} 
            className="btn btn-gold" 
            style={{ width: '100%', padding: '16px' }}
            disabled={!performance}
          >
            Export Performance CSV
          </button>
        </article>

        <article className="panel stagger" style={{ padding: '40px' }}>
          <div className="nav-label" style={{ marginBottom: '16px' }}>FINANCE</div>
          <h3 className="gold" style={{ fontSize: '1.8rem', marginBottom: '24px' }}>Profit Analysis</h3>
          
          <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '32px' }}>
            <table style={{ width: '100%', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ color: 'var(--accent)' }}>
                  <th>DISH</th>
                  <th>UNIT COST</th>
                  <th>MARGIN</th>
                </tr>
              </thead>
              <tbody>
                {(profitability || []).map((item, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '12px 0' }}>{item.dish}</td>
                    <td>${item.unitCost}</td>
                    <td className="gold">{item.margin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <button 
            onClick={() => handleExportCSV(profitability, "Profitability_Analysis")} 
            className="btn btn-outline" 
            style={{ width: '100%', padding: '16px' }}
            disabled={!profitability}
          >
            Download Financial Audit
          </button>
        </article>
      </div>

      <article className="panel reveal visible" style={{ textAlign: 'center', padding: '80px 40px' }}>
        <div className="hero-tag" style={{ marginBottom: '32px' }}>AUTOMATED EMAILS</div>
        <h3 className="gold" style={{ fontSize: '2rem', marginBottom: '16px' }}>Weekly Updates</h3>
        <p className="muted" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem', lineHeight: '1.6' }}>
          We send a weekly summary of your restaurant performance every Monday morning 
          to your registered email.
        </p>
      </article>
      
      <style jsx>{`
        table th { padding-bottom: 12px; border-bottom: 2px solid var(--border); }
        table td { padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05); }
      `}</style>
    </section>
  );
}
