import React, { useState, useEffect } from 'react';
import { Sliders, HelpCircle, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';

const Prediction = () => {
  const [targetRole, setTargetRole] = useState('Backend Developer');
  const [studyHours, setStudyHours] = useState(3);
  const [months, setMonths] = useState(4);
  const [predictedReadiness, setPredictedReadiness] = useState(76);

  const roleBaseScores = {
    "Backend Developer": 50,
    "Data Analyst": 80,
    "Cloud Engineer": 35,
    "Data Scientist": 55,
    "ML Engineer": 40
  };

  // Simulating readiness calculations dynamically as user tweaks parameters
  useEffect(() => {
    const base = roleBaseScores[targetRole] || 50;
    // Readiness increments based on hours of study per day and total months available
    const pointsGained = studyHours * months * 1.8;
    const finalScore = Math.min(Math.round(base + pointsGained), 100);
    setPredictedReadiness(finalScore);
  }, [targetRole, studyHours, months]);

  const getPersonalizedRecommendation = (score) => {
    if (score >= 90) {
      return "Excellent forecast! At this pace, you will surpass elite developer thresholds. You are fully positioned to pass dream company assessments (Google, Microsoft, Amazon). Focus on mock interviews and resume polish.";
    }
    if (score >= 75) {
      return "Strong progression. You will satisfy standard core qualifications for mid-level backend / analyst tracks. We recommend focusing on cloud infrastructure (AWS/GCP) to solidify readiness for target company tiers.";
    }
    if (score >= 60) {
      return "Moderate progression. You will satisfy general entry-level configurations, but remain weak for dream company tiers. Increase daily study hours or extend target timeline by 2 months to master advanced system architectures.";
    }
    return "Insufficient velocity. Standard data-dense roles require a minimum threshold of 60% readiness. Increase daily focus to at least 4 hours or select a wider target month window to master prerequisite skills.";
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Simulation Header */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">CAREER VELOCITY SIMULATOR</h3>
          <p className="text-xs text-dark-muted font-sans">Calculate prospective readiness levels by scaling study commitments</p>
        </div>
        <div className="flex items-center gap-2 border border-dark-border bg-slate-950 px-3.5 py-1.5 rounded text-xs">
          <TrendingUp className="w-4 h-4 text-accent-cyan" />
          <span className="text-slate-300">ACTIVE FORMULA:</span>
          <span className="text-accent-cyan font-bold">READY_VELOCITY_V1.2</span>
        </div>
      </section>

      {/* Simulator Inputs & Gauges */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sliders Input Panel */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono col-span-1 lg:col-span-2 space-y-6">
          <div className="border-b border-dark-border pb-3 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-accent-cyan" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">INPUT COMMITMENT COEFFICIENTS</h3>
          </div>

          <div className="space-y-5 text-xs">
            {/* Target Role Selector */}
            <div className="space-y-2">
              <label className="text-slate-400 uppercase tracking-widest text-[9px] block">Target Role</label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-white focus:outline-none focus:border-accent-cyan cursor-pointer transition-colors"
              >
                {Object.keys(roleBaseScores).map((role, idx) => (
                  <option key={idx} value={role}>{role}</option>
                ))}
              </select>
            </div>

            {/* Daily study hours slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Daily Study Commitment</span>
                <span className="text-accent-cyan font-bold">{studyHours} Hours / Day</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                step="1"
                value={studyHours}
                onChange={(e) => setStudyHours(Number(e.target.value))}
                className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-accent-cyan border border-dark-border"
              />
              <div className="flex justify-between text-[8px] text-dark-muted font-mono">
                <span>1 HR (MIN)</span>
                <span>12 HRS (MAX)</span>
              </div>
            </div>

            {/* Months available slider */}
            <div className="space-y-2">
              <div className="flex justify-between font-mono">
                <span className="text-slate-400 uppercase tracking-widest text-[9px]">Timeline Duration</span>
                <span className="text-accent-lime font-bold">{months} Months</span>
              </div>
              <input
                type="range"
                min="1"
                max="12"
                step="1"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
                className="w-full h-1 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-accent-lime border border-dark-border"
              />
              <div className="flex justify-between text-[8px] text-dark-muted font-mono">
                <span>1 MONTH</span>
                <span>12 MONTHS</span>
              </div>
            </div>

          </div>
        </section>

        {/* Prediction Output Gauge */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center col-span-1 min-h-[260px] font-mono">
          <CircularProgress 
            percentage={predictedReadiness} 
            size={140} 
            strokeWidth={10} 
            color={predictedReadiness >= 85 ? "lime" : predictedReadiness >= 65 ? "cyan" : "red"} 
            subLabel="FORECAST"
          />
          <span className="text-[10px] text-dark-muted font-bold mt-4 uppercase tracking-widest text-center">
            PREDICTED CAREER READY RATE
          </span>
        </section>

      </div>

      {/* Diagnostic insights */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recommended strategy details */}
        <div className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-cyan col-span-1 lg:col-span-2 space-y-3 font-mono">
          <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-cyan">
            <HelpCircle className="w-4 h-4" />
            <h3 className="text-xs font-bold uppercase tracking-wider">STRATEGY ANALYSIS RECOMMENDATIONS</h3>
          </div>
          <p className="text-slate-300 font-sans text-xs leading-relaxed">
            {getPersonalizedRecommendation(predictedReadiness)}
          </p>
        </div>

        {/* Diagnostic disclaimer warning */}
        <div className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-red flex items-start gap-3 col-span-1 font-mono text-xs">
          <AlertCircle className="w-4.5 h-4.5 text-accent-red flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-white font-bold block uppercase text-[10px] tracking-wider">TELEMETRY DISCLAIMER</span>
            <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
              Forecast scores are mathematically generated models simulating standard study tracks. Success metrics fluctuate according to code quality, project depth, and mock interview accuracy.
            </p>
          </div>
        </div>

      </section>

    </div>
  );
};

export default Prediction;
