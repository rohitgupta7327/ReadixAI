import React from 'react';
import { ShieldAlert, BookOpen, Star, AlertTriangle } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';
import RadarChart from '../components/RadarChart';

const Interview = () => {
  // Recharts Radar data
  const radarData = [
    { subject: 'Technical', A: 81, fullMark: 100 },
    { subject: 'Comm', A: 69, fullMark: 100 },
    { subject: 'Projects', A: 82, fullMark: 100 },
    { subject: 'DSA', A: 72, fullMark: 100 },
    { subject: 'GitHub', A: 83, fullMark: 100 },
    { subject: 'Resume', A: 78, fullMark: 100 }
  ];

  const subScores = [
    { name: "Technical Depth", score: 81, desc: "Surpasses basic database query & REST API benchmarks. Strong backend languages foundations.", status: "pass" },
    { subject: "Communication", score: 69, desc: "Identified stuttering points during simulated behavioral STAR scenario questions.", status: "warning" },
    { subject: "Projects Depth", score: 82, desc: "Staged portfolio displays clean codebase organization and README document structures.", status: "pass" },
    { subject: "Data Structures", score: 72, desc: "Satisfies easy-medium arrays & hashing patterns. Suboptimal speed in trees/recursion.", status: "warning" }
  ];

  const improvements = [
    { title: "Enhance Verbal STAR Methodology", desc: "During behavioral evaluations, structure situational outlines clearly: Situation -> Task -> Action -> Result. Practice pacing your speech to eliminate verbal fillers." },
    { title: "Optimize Memory Allocations in Trees", desc: "Drill recursive tree algorithms on LeetCode. Focus on lowering spatial complexities to secure top-tier technical readiness ranks." },
    { title: "Incorporate Unit Test Suites in Code", desc: "Staging Jest/PyTest files in Github projects proves technical discipline to evaluators." }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Top Scores Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Readiness Gauge */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center col-span-1 min-h-[220px]">
          <CircularProgress 
            percentage={76} 
            size={135} 
            strokeWidth={9} 
            color="cyan" 
            subLabel="INTERVIEW" 
          />
          <span className="font-mono text-[10px] text-accent-cyan uppercase tracking-widest mt-4">
            READINESS THRESHOLD
          </span>
        </section>

        {/* Detailed Description */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 md:col-span-2 flex flex-col justify-between font-mono">
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3">
              <BookOpen className="w-5 h-5 text-accent-cyan" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">INTERVIEW DIAGNOSTICS LOG</h3>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              The assessment engine evaluated your profile indices (staged resume, GitHub repositories, and LeetCode solve records). The forecast charts a <strong className="text-white">76% interview success rate</strong>, but highlights communication delivery and tree traversals as target risk points.
            </p>
          </div>

          <div className="flex items-center gap-2.5 border border-dark-border bg-slate-950/40 rounded p-2.5 text-[10px] mt-4 font-mono text-slate-400">
            <ShieldAlert className="w-4 h-4 text-accent-cyan flex-shrink-0" />
            <span>Targeting dream tiers requires a minimum threshold score of 80% across all sectors.</span>
          </div>
        </section>

      </div>

      {/* Main Grid: Radar Chart + Sub Scores List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Radar Chart (Recharts) */}
        <section className="lg:col-span-1">
          <RadarChart data={radarData} />
        </section>

        {/* Sub-scores breakdown checklist (span 2) */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 lg:col-span-2 space-y-4 font-mono">
          <div className="border-b border-dark-border pb-3 flex justify-between items-center">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">SECTOR ASSESSMENT MATRIX</h3>
            <span className="text-[9px] text-dark-muted">6 Core metrics</span>
          </div>

          <div className="space-y-3">
            {radarData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center p-2.5 border border-dark-border bg-slate-950/30 rounded">
                <div className="flex items-center gap-2.5">
                  <span className="text-accent-cyan text-sm font-bold">0{idx + 1}.</span>
                  <span className="text-xs font-bold text-slate-300 uppercase">{item.subject}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-24 bg-slate-950 rounded-full h-1.5 overflow-hidden border border-dark-border hidden md:block">
                    <div className="h-full rounded-full bg-accent-cyan" style={{ width: `${item.A}%` }} />
                  </div>
                  <span className={`text-xs font-bold ${item.A >= 80 ? 'text-accent-lime' : item.A >= 65 ? 'text-accent-cyan' : 'text-accent-red'}`}>
                    {item.A}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* Diagnostic Improvement Plan */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-cyan font-mono space-y-4">
        <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-cyan">
          <AlertTriangle className="w-4 h-4" />
          <h3 className="text-xs font-bold uppercase tracking-wider">DIAGNOSTIC CRITERIA TO IMPROVE</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
          {improvements.map((imp, idx) => (
            <div key={idx} className="space-y-2 p-3.5 bg-slate-950/40 border border-dark-border rounded hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-2 text-white font-mono text-xs font-bold">
                <Star className="w-3.5 h-3.5 text-accent-cyan" />
                <span>{imp.title}</span>
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed font-sans">{imp.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Interview;
