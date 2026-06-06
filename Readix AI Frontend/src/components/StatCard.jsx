import React from 'react';

const StatCard = ({
  title,
  value,
  change,
  isPositive = true,
  icon: Icon,
  color = 'cyan', // 'cyan' | 'lime' | 'red'
  onClick
}) => {
  const borderColors = {
    cyan: 'border-l-accent-cyan hover:border-r-accent-cyan/20 hover:border-y-accent-cyan/20',
    lime: 'border-l-accent-lime hover:border-r-accent-lime/20 hover:border-y-accent-lime/20',
    red: 'border-l-accent-red hover:border-r-accent-red/20 hover:border-y-accent-red/20'
  };

  const textColors = {
    cyan: 'text-accent-cyan',
    lime: 'text-accent-lime',
    red: 'text-accent-red'
  };

  return (
    <div 
      onClick={onClick}
      className={`relative bg-dark-card border border-dark-border border-l-4 ${borderColors[color] || 'border-l-accent-cyan'} rounded-md p-4 flex flex-col justify-between h-32 hover:bg-dark-card/80 transition-all duration-300 cursor-pointer group hover:-translate-y-1 shadow-lg`}
    >
      {/* Glow highlight */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md pointer-events-none" />
      
      <div className="flex justify-between items-start">
        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
          {title}
        </span>
        {Icon && (
          <Icon className={`w-5 h-5 ${textColors[color] || 'text-accent-cyan'} opacity-70 group-hover:opacity-100 transition-opacity`} />
        )}
      </div>

      <div className="mt-2">
        <div className="font-mono text-2xl font-bold tracking-tight text-white">
          {value}
        </div>
        <div className="flex items-center gap-1 mt-1">
          <span className={`text-xs font-mono ${isPositive ? 'text-accent-lime' : 'text-accent-red'}`}>
            {isPositive ? '▲' : '▼'} {change}
          </span>
          <span className="text-[10px] text-dark-muted font-sans uppercase">vs last week</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
