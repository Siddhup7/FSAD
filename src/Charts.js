import { useState, useEffect } from "react";

export function StatsCard({ title, value, subtitle, color = "#3B82F6", icon, trend }) {
  return (
    <div style={{
      background: "var(--bg-card)",
      borderRadius: "var(--radius-lg)",
      padding: "24px",
      boxShadow: "var(--shadow-sm)",
      border: "1px solid var(--border-color)",
      transition: "all var(--transition-base)",
      position: "relative",
      overflow: "hidden",
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = "translateY(-4px)";
      e.currentTarget.style.boxShadow = "var(--shadow-lg)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "var(--shadow-sm)";
    }}
    >
      <div style={{
        position: "absolute",
        top: "0",
        right: "0",
        width: "80px",
        height: "80px",
        background: `${color}15`,
        borderRadius: "0 0 0 80px",
      }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p style={{ margin: "0 0 8px", fontSize: "14px", color: "var(--text-secondary)", fontWeight: "500" }}>
            {title}
          </p>
          <h3 style={{ margin: "0 0 4px", fontSize: "32px", fontWeight: "700", color: "var(--text-primary)" }}>
            {value}
          </h3>
          {subtitle && (
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)" }}>
              {subtitle}
            </p>
          )}
          {trend && (
            <p style={{ 
              margin: "8px 0 0", 
              fontSize: "13px", 
              color: trend > 0 ? "#10B981" : "#EF4444",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: "4px"
            }}>
              {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}% from last month
            </p>
          )}
        </div>
        {icon && (
          <div style={{
            width: "48px",
            height: "48px",
            borderRadius: "var(--radius-md)",
            background: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}>
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}

export function DonutChart({ data, size = 200 }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;
  
  const radius = size / 2 - 20;
  const cx = size / 2;
  const cy = size / 2;

  const slices = data.map((item) => {
    const angle = (item.value / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    
    const startRad = (startAngle - 90) * (Math.PI / 180);
    const endRad = (endAngle - 90) * (Math.PI / 180);
    
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    
    const largeArcFlag = angle > 180 ? 1 : 0;
    
    return {
      path: `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`,
      color: item.color,
      label: item.label,
      value: item.value,
      percentage: Math.round((item.value / total) * 100),
    };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
      <svg width={size} height={size}>
        {slices.map((slice, index) => (
          <path
            key={index}
            d={slice.path}
            fill={slice.color}
            style={{ transition: "all 0.3s ease" }}
          />
        ))}
        <circle cx={cx} cy={cy} r={radius * 0.6} fill="var(--bg-card)" />
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {slices.map((slice, index) => (
          <div key={index} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{
              width: "12px",
              height: "12px",
              borderRadius: "3px",
              background: slice.color,
            }} />
            <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
              {slice.label}: <strong>{slice.percentage}%</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BarChart({ data, height = 200 }) {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", height, padding: "20px 0" }}>
      {data.map((item, index) => (
        <div key={index} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "500" }}>
            {item.value}
          </span>
          <div style={{
            width: "100%",
            height: `${(item.value / maxValue) * 100}%`,
            minHeight: "8px",
            background: item.color || "var(--primary-color)",
            borderRadius: "var(--radius-sm)",
            transition: "height 0.5s ease",
          }} />
          <span style={{ fontSize: "11px", color: "var(--text-secondary)", textAlign: "center" }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function LineChart({ data, height = 200, width = 400 }) {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;
  
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  const points = data.map((item, index) => {
    const x = padding + (index / (data.length - 1)) * chartWidth;
    const y = padding + chartHeight - ((item.value - minValue) / range) * chartHeight;
    return { x, y, ...item };
  });
  
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <svg width={width} height={height}>
      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
        <line
          key={i}
          x1={padding}
          y1={padding + chartHeight * (1 - ratio)}
          x2={width - padding}
          y2={padding + chartHeight * (1 - ratio)}
          stroke="var(--border-color)"
          strokeDasharray="4"
        />
      ))}
      
      {/* Area fill */}
      <path
        d={areaD}
        fill="url(#areaGradient)"
        opacity="0.3"
      />
      
      {/* Line */}
      <path
        d={pathD}
        fill="none"
        stroke="var(--primary-color)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Points */}
      {points.map((point, index) => (
        <g key={index}>
          <circle
            cx={point.x}
            cy={point.y}
            r="6"
            fill="var(--bg-card)"
            stroke="var(--primary-color)"
            strokeWidth="3"
          />
          <title>{point.label}: {point.value}</title>
        </g>
      ))}
      
      {/* X-axis labels */}
      {points.map((point, index) => (
        <text
          key={index}
          x={point.x}
          y={height - 10}
          textAnchor="middle"
          fontSize="11"
          fill="var(--text-muted)"
        >
          {point.label}
        </text>
      ))}
      
      <defs>
        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="var(--primary-color)" />
          <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function ProgressBar({ value, max = 100, color = "var(--primary-color)", showLabel = true }) {
  const percentage = Math.min((value / max) * 100, 100);
  
  return (
    <div style={{ width: "100%" }}>
      {showLabel && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "14px", color: "var(--text-secondary)" }}>Progress</span>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{Math.round(percentage)}%</span>
        </div>
      )}
      <div style={{
        width: "100%",
        height: "10px",
        background: "var(--bg-secondary)",
        borderRadius: "var(--radius-full)",
        overflow: "hidden",
      }}>
        <div style={{
          width: `${percentage}%`,
          height: "100%",
          background: color,
          borderRadius: "var(--radius-full)",
          transition: "width 0.5s ease",
        }} />
      </div>
    </div>
  );
}
