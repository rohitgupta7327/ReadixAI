import React from 'react';

const CircularProgress = ({ 
  percentage = 0, 
  size = 120, 
  strokeWidth = 8, 
  color = 'cyan', // 'cyan' | 'lime' | 'red'
  label = '',
  subLabel = ''
}) => {
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const colorMap = {
    cyan: {
      stroke: '#00f0ff',
      glow: 'rgba(0, 240, 255, 0.4)',
      bg: 'rgba(0, 240, 255, 0.1)',
      text: 'text-accent-cyan'
    },
    lime: {
      stroke: '#39ff14',
      glow: 'rgba(57, 255, 20, 0.4)',
      bg: 'rgba(57, 255, 20, 0.1)',
      text: 'text-accent-lime'
    },
    red: {
      stroke: '#ef4444',
      glow: 'rgba(239, 68, 68, 0.4)',
      bg: 'rgba(239, 68, 68, 0.1)',
      text: 'text-accent-red'
    }
  };

  const selectedColor = colorMap[color] || colorMap.cyan;

  return (
    <div className="flex flex-col items-center justify-center font-mono">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Outer tech dotted details */}
        <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
          {/* Background Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            className="stroke-dark-border"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Decorative Dotted/Dashed outer ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius + 4}
            stroke="rgba(100, 116, 139, 0.15)"
            strokeWidth={1}
            strokeDasharray="4 4"
            fill="transparent"
          />
          {/* Active progress ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={selectedColor.stroke}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 4px ${selectedColor.glow})`,
              transition: 'stroke-dashoffset 0.6s ease-in-out'
            }}
          />
        </svg>
        {/* Centered Percentage */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold tracking-tighter ${selectedColor.text}`}>
            {percentage}%
          </span>
          {subLabel && (
            <span className="text-[9px] text-dark-muted uppercase tracking-widest mt-0.5">
              {subLabel}
            </span>
          )}
        </div>
      </div>
      {label && (
        <span className="mt-3 text-xs tracking-wider text-slate-300 font-mono uppercase">
          {label}
        </span>
      )}
    </div>
  );
};

export default CircularProgress;
