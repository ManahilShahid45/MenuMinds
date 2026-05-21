import React from 'react';

const PremiumLineChart = ({ data = [], color = "var(--accent)" }) => {
  if (data.length < 2) return <div className="muted">Insufficient data for trend analysis.</div>;
  
  const width = 600;
  const height = 180;
  const padding = 20;
  
  const maxVal = Math.max(...data) || 1;
  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
    const y = height - ((val / maxVal) * (height - padding * 2) + padding);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto' }}>
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`M ${points.split(' ')[0]} L ${points} L ${width-padding},${height} L ${padding},${height} Z`}
          fill="url(#chartGradient)"
        />
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
          style={{ filter: 'drop-shadow(0px 4px 8px rgba(0,0,0,0.5))' }}
        >
          <animate 
            attributeName="stroke-dasharray" 
            from="0,1000" to="1000,0" 
            dur="1.5s" 
          />
        </polyline>
        {data.map((val, i) => {
          const x = (i / (data.length - 1)) * (width - padding * 2) + padding;
          const y = height - ((val / maxVal) * (height - padding * 2) + padding);
          return (
            <circle key={i} cx={x} cy={y} r="4" fill="var(--bg)" stroke={color} strokeWidth="2">
              <animate attributeName="r" values="0;4" dur="0.5s" begin={`${i * 0.1}s`} fill="freeze" />
            </circle>
          );
        })}
      </svg>
    </div>
  );
};

const PremiumDonutChart = ({ items = [] }) => {
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  const radius = 80;
  const center = 100;
  const strokeWidth = 15;
  const circumference = 2 * Math.PI * radius;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
      <svg width="200" height="200" viewBox="0 0 200 200">
        {items.map((item, i) => {
          const percentage = (item.value / total) * 100;
          const dashArray = `${(percentage / 100) * circumference} ${circumference}`;
          const dashOffset = -currentAngle;
          currentAngle += (percentage / 100) * circumference;
          
          return (
            <circle
              key={i}
              cx={center}
              cy={center}
              r={radius}
              fill="transparent"
              stroke={item.color || `hsl(${i * 45}, 70%, 60%)`}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${center} ${center})`}
              style={{ transition: 'all 0.5s ease' }}
            >
              <title>{item.label}: {percentage.toFixed(1)}%</title>
            </circle>
          );
        })}
        <text x="100" y="105" textAnchor="middle" fill="var(--muted)" style={{ fontSize: '10px', fontWeight: '800', letterSpacing: '0.1em' }}>MIX</text>
      </svg>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: item.color || `hsl(${i * 45}, 70%, 60%)` }}></div>
            <div style={{ fontSize: '0.85rem' }}>
              <span className="muted">{item.label}</span>
              <span style={{ marginLeft: '8px', fontWeight: '700' }}>{((item.value / total) * 100).toFixed(0)}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { PremiumLineChart, PremiumDonutChart };
