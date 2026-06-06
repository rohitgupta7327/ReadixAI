import React from 'react';
import { CheckCircle, AlertTriangle, AlertCircle, FileText, Sparkles } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';

const ATSScore = () => {
  const checklist = [
    { label: "Document Formatting & Fonts", status: "pass", detail: "Standard Arial/Calibri layout, single column, machine readable." },
    { label: "Resume Length", status: "pass", detail: "Optimal word count (520 words) fits standard 1-page template." },
    { label: "Industry Core Keywords", status: "warning", detail: "Missing: Kubernetes, System Design, CI/CD, TypeScript." },
    { label: "Action Verb Density", status: "fail", detail: "Contains weak markers: 'helped with', 'responsible for', 'worked on'." },
    { label: "Quantified Accomplishments", status: "fail", detail: "Fewer than 20% of bullet points contain metric-driven outcomes." },
    { label: "Certifications Aligned", status: "pass", detail: "AWS Cloud Practitioner certification correctly listed." }
  ];

  const weakAreas = [
    { title: "Deficit of Quantified Metrics", desc: "Most work experience descriptions lack numerical evidence of impact. Replace generic descriptions with metricized values (e.g., 'Optimized query latency by 45%', 'Spearheaded migration saving $12K/yr')." },
    { title: "Weak Action Verbs", desc: "Detected repetitive passive language. Swap passive terms for high-impact action verbs (e.g., use 'Orchestrated', 'Architected', 'Synthesized' instead of 'Worked on', 'Handled')." },
    { title: "Target Keyword Gaps", desc: "The resume does not mention critical tools used by modern infrastructure teams: 'Kubernetes', 'CI/CD', 'TypeScript', and 'Microservices'." }
  ];

  const improvementTips = [
    "Inject at least 5 structured metrics detailing team size, percentage optimization, or dollar savings.",
    "Refactor the experience header to highlight your targeted career track: 'Backend Developer'.",
    "Replace passive phrases with active verbs (e.g., Spearheaded, Orchestrated, Synthesized).",
    "Include a dedicated 'Technical Skills' section categorizing programming languages, frameworks, and databases."
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Top Section: Score Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Gauge Card */}
        <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center col-span-1 min-h-[220px]">
          <CircularProgress 
            percentage={78} 
            size={130} 
            strokeWidth={9} 
            color="cyan" 
            subLabel="SCORE" 
          />
          <span className="font-mono text-[10px] text-accent-cyan uppercase tracking-widest mt-4">
            COMPATIBILITY INDEX
          </span>
        </div>

        {/* Impact Overview */}
        <div className="bg-dark-card border border-dark-border rounded-md p-5 md:col-span-2 flex flex-col justify-between font-mono">
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3">
              <FileText className="w-5 h-5 text-accent-cyan" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">RESUME ANALYSIS METRICS</h3>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              The AI Parser parsed your staged file (<span className="text-white font-mono">resume.pdf</span>). Analysis shows strong formatting compliance, but critical deficits in keyword alignment and action-oriented metric quantification limit your overall score.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 text-center text-[10px]">
            <div className="bg-slate-950 border border-dark-border p-2 rounded">
              <span className="text-dark-muted block">KEYWORDS</span>
              <span className="text-accent-red font-bold text-xs mt-1 block">12 / 24</span>
            </div>
            <div className="bg-slate-950 border border-dark-border p-2 rounded">
              <span className="text-dark-muted block">VERB DENSITY</span>
              <span className="text-accent-red font-bold text-xs mt-1 block">4.2% (Low)</span>
            </div>
            <div className="bg-slate-950 border border-dark-border p-2 rounded">
              <span className="text-dark-muted block">COMPATIBILITY</span>
              <span className="text-accent-lime font-bold text-xs mt-1 block">MATCHED</span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Breakdown Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Detailed Checklist */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 lg:col-span-2 space-y-4 font-mono">
          <div className="border-b border-dark-border pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">PARSING MATRIX CHECKLIST</h3>
          </div>

          <div className="space-y-3">
            {checklist.map((item, idx) => {
              const statusColors = {
                pass: { border: "border-accent-lime/20 bg-accent-lime/5", icon: CheckCircle, text: "text-accent-lime" },
                warning: { border: "border-accent-cyan/20 bg-accent-cyan/5", icon: AlertCircle, text: "text-accent-cyan" },
                fail: { border: "border-accent-red/20 bg-accent-red/5", icon: AlertTriangle, text: "text-accent-red" }
              };
              const style = statusColors[item.status] || statusColors.pass;
              const Icon = style.icon;

              return (
                <div key={idx} className={`border rounded p-3 flex gap-3 ${style.border}`}>
                  <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${style.text}`} />
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white block">{item.label}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Weak Areas & Improvement Tips */}
        <section className="space-y-6">
          
          {/* Weak Areas */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-red space-y-4 font-mono">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-red">
              <AlertTriangle className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wider">WEAK AREAS</h3>
            </div>
            
            <div className="space-y-4">
              {weakAreas.map((area, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xs font-bold text-white block">{area.title}</span>
                  <p className="text-[10px] text-slate-400 font-sans leading-relaxed">{area.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick tips list */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-cyan space-y-4 font-mono">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-cyan">
              <Sparkles className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wider">IMPROVEMENT ACTION PLAN</h3>
            </div>
            <ul className="space-y-3 font-sans text-xs text-slate-300">
              {improvementTips.map((tip, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="text-accent-cyan font-mono font-bold">{idx + 1}.</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

        </section>

      </div>

    </div>
  );
};

export default ATSScore;
