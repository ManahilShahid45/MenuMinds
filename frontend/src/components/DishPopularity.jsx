import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import '../styles/theme.css';

const DishPopularity = () => {
  const [popularityData, setPopularityData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await api.getPopularity();
        setPopularityData(data);
      } catch (error) {
        console.error("Error fetching popularity data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="premium-loading-container">
        <div className="premium-spinner"></div>
        <p>Synchronizing Demand Intelligence...</p>
      </div>
    );
  }

  // Transform data for Recharts
  const chartData = Object.entries(popularityData)
    .map(([name, orders]) => ({ name, orders }))
    .sort((a, b) => b.orders - a.orders)
    .slice(0, 10); // Top 10

  const totalAnalyzed = Object.keys(popularityData).length;
  const topPerformer = chartData[0] || null;
  const lowestPerformer = chartData.length > 0 ? chartData[chartData.length - 1] : null;
  
  const averageOrders = chartData.length > 0 
    ? Math.round(chartData.reduce((acc, curr) => acc + curr.orders, 0) / chartData.length) 
    : 0;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="premium-tooltip">
          <p className="tooltip-label">{label}</p>
          <p className="tooltip-value">
            <span className="tooltip-dot"></span>
            {payload[0].value} Total Orders
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="premium-module">
      <div className="premium-header">
        <h1 className="premium-title glow-text">Dish Popularity Intelligence</h1>
        <p className="premium-subtitle">Real-time demand velocity and menu ranking analytics.</p>
      </div>

      <div className="premium-insights-grid">
        <div className="insight-card glass-panel top-performer">
          <div className="insight-icon">🔥</div>
          <div className="insight-content">
            <span className="insight-label">Viral Leader</span>
            <span className="insight-value">{topPerformer ? topPerformer.name : 'N/A'}</span>
            <span className="insight-subtext">{topPerformer ? `${topPerformer.orders} Orders Recorded` : ''}</span>
          </div>
        </div>

        <div className="insight-card glass-panel">
          <div className="insight-icon">📊</div>
          <div className="insight-content">
            <span className="insight-label">Average Demand</span>
            <span className="insight-value">{averageOrders} <span style={{fontSize: '1rem'}}>orders/dish</span></span>
            <span className="insight-subtext">Across {totalAnalyzed} tracked items</span>
          </div>
        </div>

        <div className="insight-card glass-panel alert">
          <div className="insight-icon">⚠️</div>
          <div className="insight-content">
            <span className="insight-label">Lowest Velocity</span>
            <span className="insight-value">{lowestPerformer ? lowestPerformer.name : 'N/A'}</span>
            <span className="insight-subtext">Action recommended</span>
          </div>
        </div>
      </div>

      <div className="premium-chart-container glass-panel">
        <h2 className="chart-title">Demand Velocity Distribution</h2>
        
        {chartData.length > 0 ? (
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
              >
                <defs>
                  <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C8A96B" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#8A7244" stopOpacity={0.8}/>
                  </linearGradient>
                  <linearGradient id="glowGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E0C58E" stopOpacity={1}/>
                    <stop offset="100%" stopColor="#C8A96B" stopOpacity={0.9}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.4)" 
                  tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12, fontFamily: 'Inter' }}
                  tickMargin={15}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.1)" 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  tickFormatter={(val) => `${val}`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                <Bar 
                  dataKey="orders" 
                  radius={[6, 6, 0, 0]} 
                  animationDuration={1500}
                  animationEasing="ease-out"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={index === 0 ? "url(#glowGradient)" : "url(#goldGradient)"} 
                      className={index === 0 ? "top-bar-glow" : ""}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="empty-state-glass">
            <div className="empty-icon">📡</div>
            <h3>Awaiting Data Streams</h3>
            <p>Upload your menu to generate intelligent demand tracking.</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .premium-module {
          animation: fadeSlideUp 0.6s ease-out;
        }

        .premium-loading-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 60vh;
          color: var(--gold-accent);
          font-family: 'Inter', sans-serif;
          letter-spacing: 1px;
        }

        .premium-spinner {
          width: 50px;
          height: 50px;
          border: 3px solid rgba(200, 169, 107, 0.2);
          border-top-color: var(--gold-accent);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: 20px;
        }

        .glow-text {
          text-shadow: 0 0 20px rgba(200, 169, 107, 0.4);
        }

        .premium-insights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
          margin-bottom: 2.5rem;
        }

        .glass-panel {
          background: rgba(20, 22, 26, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .glass-panel:hover {
          transform: translateY(-5px);
          border-color: rgba(200, 169, 107, 0.3);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(200, 169, 107, 0.1) inset;
        }

        .insight-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          position: relative;
          overflow: hidden;
        }

        .insight-card.top-performer::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold-accent), transparent);
        }

        .insight-icon {
          font-size: 2.5rem;
          background: rgba(200, 169, 107, 0.1);
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          border: 1px solid rgba(200, 169, 107, 0.2);
        }

        .insight-content {
          display: flex;
          flex-direction: column;
        }

        .insight-label {
          color: rgba(255, 255, 255, 0.5);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 0.3rem;
        }

        .insight-value {
          color: #fff;
          font-size: 1.8rem;
          font-weight: 700;
          font-family: 'Playfair Display', serif;
          margin-bottom: 0.2rem;
        }

        .insight-subtext {
          color: var(--gold-accent);
          font-size: 0.85rem;
        }

        .alert .insight-icon {
          background: rgba(255, 71, 87, 0.1);
          border-color: rgba(255, 71, 87, 0.2);
        }
        
        .alert .insight-subtext {
          color: #ff4757;
        }

        .premium-chart-container {
          padding: 2.5rem;
        }

        .chart-title {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          margin-bottom: 2rem;
          color: rgba(255, 255, 255, 0.9);
          border-left: 4px solid var(--gold-accent);
          padding-left: 1rem;
        }

        .premium-tooltip {
          background: rgba(15, 17, 21, 0.95);
          border: 1px solid rgba(200, 169, 107, 0.3);
          backdrop-filter: blur(8px);
          padding: 1rem 1.5rem;
          border-radius: 8px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        }

        .tooltip-label {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .tooltip-value {
          color: #fff;
          font-size: 1.2rem;
          font-weight: bold;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tooltip-dot {
          width: 8px;
          height: 8px;
          background: var(--gold-accent);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--gold-accent);
        }

        .empty-state-glass {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 4rem 2rem;
          text-align: center;
        }

        .empty-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .empty-state-glass h3 {
          color: var(--gold-accent);
          margin-bottom: 0.5rem;
        }

        .empty-state-glass p {
          color: rgba(255, 255, 255, 0.5);
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default DishPopularity;
