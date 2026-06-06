import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Landmark, ShieldCheck, Zap } from 'lucide-react';

const CompanyCard = ({
  companyName,
  tier = 'Target', // 'Dream' | 'Target' | 'Safe'
  readiness = 70,
  strengths = [],
  gaps = [],
  requirements = []
}) => {
  const [expanded, setExpanded] = useState(false);

  const tierColors = {
    Dream: 'text-purple-400 bg-purple-950/40 border-purple-500/30',
    Target: 'text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20',
    Safe: 'text-accent-lime bg-accent-lime/10 border-accent-lime/20'
  };

  const getBarColor = (val) => {
    if (val >= 80) return 'bg-accent-lime';
    if (val >= 60) return 'bg-accent-cyan';
    return 'bg-accent-red';
  };

  return (
    <div className="bg-dark-card border border-dark-border rounded-md hover:border-slate-700 transition-all duration-300 shadow-md">
      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-slate-800/40 border border-slate-700/50 rounded">
              <Landmark className="w-5 h-5 text-accent-cyan" />
            </div>
            <span className="font-mono text-base font-bold text-white tracking-wide">
              {companyName}
            </span>
          </div>
          <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded border ${tierColors[tier] || tierColors.Target}`}>
            {tier}
          </span>
        </div>

        {/* Readiness Bar */}
        <div className="space-y-1.5 mt-4">
          <div className="flex justify-between text-xs font-mono">
            <span className="text-slate-400">Readiness Score</span>
            <span className="text-white font-bold">{readiness}%</span>
          </div>
          <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-dark-border">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${getBarColor(readiness)}`}
              style={{ width: `${readiness}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full mt-4 flex items-center justify-center gap-1.5 py-1.5 border border-dashed border-dark-border hover:border-slate-600 text-slate-400 hover:text-white rounded text-xs font-mono cursor-pointer transition-colors"
        >
          {expanded ? (
            <>
              <span>COLLAPSE DATA</span>
              <ChevronUp className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <span>ANALYZE METRICS</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-dark-border bg-slate-950/40 p-5 space-y-4 text-xs font-mono animate-fadeIn">
          {/* Strengths */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-accent-lime">
              <ShieldCheck className="w-4 h-4" />
              <span className="uppercase font-bold tracking-wider">Strengths</span>
            </div>
            <ul className="space-y-1 pl-5 text-slate-300 list-disc font-sans">
              {strengths.map((str, idx) => (
                <li key={idx}>{str}</li>
              ))}
            </ul>
          </div>

          {/* Gaps */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-accent-red">
              <Zap className="w-4 h-4 rotate-180" />
              <span className="uppercase font-bold tracking-wider">Critical Gaps</span>
            </div>
            <ul className="space-y-1 pl-5 text-slate-300 list-disc font-sans">
              {gaps.map((gp, idx) => (
                <li key={idx} className="text-accent-red/90">{gp}</li>
              ))}
            </ul>
          </div>

          {/* Required Skills */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-accent-cyan">
              <Zap className="w-4 h-4" />
              <span className="uppercase font-bold tracking-wider">Prerequisites Needed</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1 font-sans">
              {requirements.map((req, idx) => (
                <span 
                  key={idx} 
                  className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]"
                >
                  {req}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CompanyCard;
