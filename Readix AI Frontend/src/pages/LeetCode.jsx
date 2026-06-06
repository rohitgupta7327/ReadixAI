import React, { useState } from 'react';
import { Code2, Play, Award, Zap, ChevronRight, Activity } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';

const LeetCode = () => {
  const [username, setUsername] = useState('alexm_leetcode');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(true);

  const mockReport = {
    readinessScore: 72,
    contestRating: 1684,
    contestPercentile: "Top 12.4%",
    solvedTotals: {
      easy: { solved: 120, total: 650, color: "lime" },
      medium: { solved: 85, total: 1400, color: "cyan" },
      hard: { solved: 12, total: 600, color: "red" }
    },
    strengths: [
      "Consistent accuracy on array and hashing problems (84% success rate).",
      "Frequent submissions on medium difficulty dynamic programming questions.",
      "Above average contest participation consistency."
    ],
    weaknesses: [
      "Low accuracy on hard level tree and graph structures (fewer than 20% accepted).",
      "Average execution runtime optimizations are in the bottom 30th percentile.",
      "Suboptimal progress in advanced recursion techniques."
    ]
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    setIsAnalyzing(true);
    setShowResults(false);

    // Simulate API analyzing wait
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Top Input Bar */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono">
        <div className="border-b border-dark-border pb-3 mb-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">LEETCODE DSA INDEXER</h3>
          <p className="text-[10px] text-dark-muted font-sans mt-0.5">Enter username to profile problem solving analytics</p>
        </div>

        <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative flex items-center bg-slate-950 border border-dark-border rounded">
            <Code2 className="absolute left-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. leetcode_username"
              className="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="bg-accent-cyan hover:bg-cyan-400 text-dark-bg px-6 py-2.5 rounded font-bold text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all font-mono"
          >
            {isAnalyzing ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-dark-bg border-t-transparent rounded-full animate-spin" />
                <span>COMPUTING...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>PULL METRICS</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Results Display */}
      {showResults && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Main Ring Metrics Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Overall DSA Readiness Gauge */}
            <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center col-span-1 min-h-[260px] font-mono">
              <CircularProgress 
                percentage={mockReport.readinessScore} 
                size={140} 
                strokeWidth={10} 
                color="cyan" 
                subLabel="DSA INDEX" 
              />
              <span className="text-[10px] text-dark-muted font-bold mt-4 uppercase tracking-widest text-center">
                Overall Data Structures Readiness
              </span>
            </section>

            {/* Sub difficulty rings */}
            <section className="bg-dark-card border border-dark-border rounded-md p-5 col-span-1 lg:col-span-2 flex flex-col justify-between">
              <div className="border-b border-dark-border pb-3 mb-4 font-mono">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">DIFFICULTY METRIC BREAKDOWN</h3>
              </div>

              <div className="grid grid-cols-3 gap-4 py-2">
                
                {/* Easy Ring */}
                <div className="flex flex-col items-center">
                  <CircularProgress 
                    percentage={Math.round((mockReport.solvedTotals.easy.solved / mockReport.solvedTotals.easy.total) * 100)} 
                    size={80} 
                    strokeWidth={6} 
                    color="lime" 
                    subLabel={`${mockReport.solvedTotals.easy.solved}`}
                  />
                  <span className="font-mono text-[9px] text-accent-lime uppercase tracking-widest mt-2">EASY LEVEL</span>
                  <span className="font-mono text-[8px] text-slate-500 mt-0.5">/ {mockReport.solvedTotals.easy.total}</span>
                </div>

                {/* Medium Ring */}
                <div className="flex flex-col items-center">
                  <CircularProgress 
                    percentage={Math.round((mockReport.solvedTotals.medium.solved / mockReport.solvedTotals.medium.total) * 100)} 
                    size={80} 
                    strokeWidth={6} 
                    color="cyan" 
                    subLabel={`${mockReport.solvedTotals.medium.solved}`}
                  />
                  <span className="font-mono text-[9px] text-accent-cyan uppercase tracking-widest mt-2">MEDIUM LEVEL</span>
                  <span className="font-mono text-[8px] text-slate-500 mt-0.5">/ {mockReport.solvedTotals.medium.total}</span>
                </div>

                {/* Hard Ring */}
                <div className="flex flex-col items-center">
                  <CircularProgress 
                    percentage={Math.round((mockReport.solvedTotals.hard.solved / mockReport.solvedTotals.hard.total) * 100)} 
                    size={80} 
                    strokeWidth={6} 
                    color="red" 
                    subLabel={`${mockReport.solvedTotals.hard.solved}`}
                  />
                  <span className="font-mono text-[9px] text-accent-red uppercase tracking-widest mt-2">HARD LEVEL</span>
                  <span className="font-mono text-[8px] text-slate-500 mt-0.5">/ {mockReport.solvedTotals.hard.total}</span>
                </div>

              </div>

              <div className="border-t border-dark-border pt-3 mt-4 text-[10px] font-mono text-dark-muted flex justify-between items-center">
                <span>TOTAL PROBLEMS SOLVED: <strong className="text-white">217</strong></span>
                <span>ACCEPTANCE: <strong className="text-white">54.2%</strong></span>
              </div>
            </section>

          </div>

          {/* Contest Stats + Diagnostics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono">
            
            {/* Contest rating info */}
            <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col justify-between h-56 col-span-1">
              <div className="flex justify-between items-start text-dark-muted pb-3 border-b border-dark-border">
                <span className="text-[9px] uppercase tracking-widest">CONTEST STANDING</span>
                <Award className="w-4.5 h-4.5 text-accent-cyan" />
              </div>
              <div className="py-2">
                <div className="text-2xl font-bold text-white">{mockReport.contestRating}</div>
                <div className="text-xs text-accent-lime font-bold mt-1">{mockReport.contestPercentile}</div>
              </div>
              <span className="text-[8px] text-dark-muted uppercase tracking-wider block">Indexed from 6 rated contest rounds</span>
            </div>

            {/* Topic breakdowns */}
            <div className="bg-dark-card border border-dark-border rounded-md p-5 col-span-1 lg:col-span-2 space-y-4">
              <div className="border-b border-dark-border pb-3 flex justify-between items-center">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">DSA TOPICS SPEEDOMETER</h3>
                <Activity className="w-4 h-4 text-accent-cyan" />
              </div>

              <div className="space-y-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-300 font-bold">Arrays & Hashing</span>
                    <span className="text-accent-lime font-bold">84% Accuracy</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1 border border-dark-border">
                    <div className="h-full rounded-full bg-accent-lime" style={{ width: '84%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-300 font-bold">Dynamic Programming</span>
                    <span className="text-accent-cyan font-bold">65% Accuracy</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1 border border-dark-border">
                    <div className="h-full rounded-full bg-accent-cyan" style={{ width: '65%' }} />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-slate-300 font-bold">Trees & Graphs</span>
                    <span className="text-accent-red font-bold">18% Accuracy</span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-1 border border-dark-border">
                    <div className="h-full rounded-full bg-accent-red" style={{ width: '18%' }} />
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Diagnostics lists */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            <section className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-lime space-y-4">
              <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-lime font-mono">
                <Zap className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">STRENGTHS</h3>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                {mockReport.strengths.map((str, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent-lime font-mono">✔</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-red space-y-4">
              <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-red font-mono">
                <Zap className="w-4 h-4 rotate-180" />
                <h3 className="text-xs font-bold uppercase tracking-wider">DEFICITS</h3>
              </div>
              <ul className="space-y-3 text-xs text-slate-300">
                {mockReport.weaknesses.map((wk, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent-red font-mono">🗙</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

        </div>
      )}

    </div>
  );
};

export default LeetCode;
