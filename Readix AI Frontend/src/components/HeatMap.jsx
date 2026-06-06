import React from 'react';

const HeatMap = ({
  title = "Weekly Learning Activity",
  subtitle = "GitHub commits, LeetCode submissions & learning hours combined",
  color = "lime" // "lime" | "cyan"
}) => {
  // Generate mock grid data for 24 weeks x 7 days
  const weeks = 24;
  const days = 7;
  
  // Custom seed to create a realistic-looking mock heatmap (varying weights)
  const getActivityLevel = (w, d) => {
    // Generate a pseudo-random looking pattern that has dense clusters and weekends off
    const seed = (w * 3 + d * 7) % 19;
    if (d === 0 || d === 6) { // Weekends have lower activity generally
      return seed % 4 === 0 ? 1 : 0;
    }
    if (seed % 7 === 0) return 3;
    if (seed % 11 === 0) return 4;
    if (seed % 3 === 0) return 2;
    if (seed % 5 === 0) return 1;
    return 0;
  };

  const getCellColor = (level) => {
    if (color === "cyan") {
      const ramps = {
        0: "bg-slate-900 border-slate-950",
        1: "bg-cyan-950/60 border-cyan-900/30",
        2: "bg-cyan-800/60 border-cyan-700/30",
        3: "bg-cyan-600 border-cyan-500/50 shadow-[0_0_4px_rgba(6,182,212,0.3)]",
        4: "bg-accent-cyan border-cyan-300 shadow-[0_0_8px_rgba(0,240,255,0.6)]"
      };
      return ramps[level];
    } else {
      const ramps = {
        0: "bg-slate-900 border-slate-950",
        1: "bg-emerald-950/60 border-emerald-900/30",
        2: "bg-emerald-800/60 border-emerald-700/30",
        3: "bg-emerald-600 border-emerald-500/50 shadow-[0_0_4px_rgba(16,185,129,0.3)]",
        4: "bg-accent-lime border-lime-300 shadow-[0_0_8px_rgba(57,255,20,0.6)]"
      };
      return ramps[level];
    }
  };

  const monthLabels = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const dayLabels = ["Mon", "Wed", "Fri"];

  return (
    <div className="bg-dark-card border border-dark-border rounded-md p-5 shadow-md">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-2 mb-4 font-mono">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">{title}</h3>
          <p className="text-[10px] text-dark-muted font-sans mt-0.5">{subtitle}</p>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] text-slate-400">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded bg-slate-900 border border-slate-950" />
          <div className={`w-2.5 h-2.5 rounded ${color === 'cyan' ? 'bg-cyan-950/60' : 'bg-emerald-950/60'}`} />
          <div className={`w-2.5 h-2.5 rounded ${color === 'cyan' ? 'bg-cyan-800/60' : 'bg-emerald-800/60'}`} />
          <div className={`w-2.5 h-2.5 rounded ${color === 'cyan' ? 'bg-cyan-600' : 'bg-emerald-600'}`} />
          <div className={`w-2.5 h-2.5 rounded ${color === 'cyan' ? 'bg-accent-cyan' : 'bg-accent-lime'}`} />
          <span>More</span>
        </div>
      </div>

      <div className="flex gap-2 select-none overflow-x-auto pb-2">
        {/* Days label column */}
        <div className="flex flex-col justify-between text-[9px] font-mono text-dark-muted h-[74px] pr-1 mt-[14px]">
          {dayLabels.map((lbl, idx) => (
            <span key={idx}>{lbl}</span>
          ))}
        </div>

        {/* Heatmap Grid */}
        <div className="flex-1 flex flex-col gap-1.5 min-w-[340px]">
          {/* Months label strip */}
          <div className="flex justify-between text-[9px] font-mono text-dark-muted pr-4">
            {monthLabels.map((lbl, idx) => (
              <span key={idx}>{lbl}</span>
            ))}
          </div>

          <div className="flex gap-1">
            {Array.from({ length: weeks }).map((_, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1">
                {Array.from({ length: days }).map((_, dIdx) => {
                  const level = getActivityLevel(wIdx, dIdx);
                  return (
                    <div
                      key={dIdx}
                      className={`w-2.5 h-2.5 rounded-[1px] border transition-all duration-200 cursor-pointer ${getCellColor(level)}`}
                      title={`Activity index: ${level}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeatMap;
