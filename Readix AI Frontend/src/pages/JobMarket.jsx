import React from 'react';
import { 
  BarChart, Bar, LineChart, Line, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { LineChart as ChartIcon, Landmark, CircleDollarSign, ArrowUpRight } from 'lucide-react';

const JobMarket = () => {
  // Recharts Mock data
  const demandData = [
    { name: 'Python', demand: 94 },
    { name: 'SQL', demand: 88 },
    { name: 'AWS', demand: 82 },
    { name: 'React', demand: 76 },
    { name: 'Docker', demand: 70 },
    { name: 'GenAI', demand: 68 },
    { name: 'Kubernetes', demand: 58 }
  ];

  const trendData = [
    { month: 'Jan', index: 105 },
    { month: 'Feb', index: 110 },
    { month: 'Mar', index: 108 },
    { month: 'Apr', index: 115 },
    { month: 'May', index: 125 },
    { month: 'Jun', index: 132 }
  ];

  const salaries = [
    { title: "Backend Engineer", range: "$110,000 - $145,000", growth: "+8.2%" },
    { title: "ML Engineer", range: "$135,000 - $190,000", growth: "+14.5%" },
    { title: "Data Scientist", range: "$120,000 - $165,000", growth: "+5.1%" },
    { title: "Cloud Architect", range: "$130,000 - $180,000", growth: "+10.3%" },
    { title: "Data Analyst", range: "$80,000 - $115,000", growth: "+4.0%" }
  ];

  const topEmployers = [
    { name: "Google", openRoles: 142, tier: "Dream" },
    { name: "Amazon", openRoles: 218, tier: "Dream" },
    { name: "Microsoft", openRoles: 165, tier: "Dream" },
    { name: "Deloitte", openRoles: 420, tier: "Target" },
    { name: "Accenture", openRoles: 512, tier: "Target" }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Overview Block */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">JOB MARKET ANALYTICS INDEX</h3>
          <p className="text-xs text-dark-muted font-sans">Live telemetry tracking core industry hiring trends & salary valuations</p>
        </div>
        <div className="flex items-center gap-2 border border-dark-border bg-slate-950 px-3.5 py-1.5 rounded text-xs">
          <ChartIcon className="w-4 h-4 text-accent-cyan" />
          <span className="text-slate-300">MARKET PULSE:</span>
          <span className="text-accent-cyan font-bold">BULLISH</span>
        </div>
      </section>

      {/* Recharts Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Skill Demand Bar Chart */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono h-80 flex flex-col justify-between">
          <div className="border-b border-dark-border pb-2.5 mb-2 flex justify-between items-center">
            <span className="text-xs font-bold text-white uppercase tracking-wider">IN-DEMAND SKILLS INDEX (%)</span>
            <span className="text-[9px] text-dark-muted uppercase font-bold">YTD Metric</span>
          </div>

          <div className="flex-1 w-full mt-2">
            <ResponsiveContainer width="100%" height="95%">
              <BarChart data={demandData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#162035" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d121f', borderColor: '#162035', color: '#fff', fontFamily: 'Space Mono', fontSize: 11 }}
                  labelStyle={{ fontWeight: 'bold', color: '#00f0ff' }}
                />
                <Bar dataKey="demand" fill="#00f0ff" radius={[2, 2, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Hiring Growth Line Chart */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono h-80 flex flex-col justify-between">
          <div className="border-b border-dark-border pb-2.5 mb-2 flex justify-between items-center">
            <span className="text-xs font-bold text-white uppercase tracking-wider">GLOBAL HIRING VELOCITY INDEX</span>
            <span className="text-[9px] text-dark-muted uppercase font-bold">Monthly Trend</span>
          </div>

          <div className="flex-1 w-full mt-2">
            <ResponsiveContainer width="100%" height="95%">
              <LineChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#162035" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d121f', borderColor: '#162035', color: '#fff', fontFamily: 'Space Mono', fontSize: 11 }}
                  labelStyle={{ fontWeight: 'bold', color: '#39ff14' }}
                />
                <Line type="monotone" dataKey="index" stroke="#39ff14" strokeWidth={2.5} dot={{ fill: '#39ff14', r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

      </div>

      {/* Salary valuations and Top Employers grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-mono">
        
        {/* Salaries list (span 2) */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 lg:col-span-2 space-y-4">
          <div className="border-b border-dark-border pb-3 flex items-center gap-2">
            <CircleDollarSign className="w-4 h-4 text-accent-cyan" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">SALARY VALUATION MATRIX</h3>
          </div>

          <div className="space-y-3">
            {salaries.map((s, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 border border-dark-border bg-slate-950/40 rounded hover:border-slate-700 transition-colors">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-white block">{s.title}</span>
                  <span className="text-[10px] text-dark-muted block">Annualized Scale</span>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <span className="text-xs font-bold text-white">{s.range}</span>
                  <span className="text-[10px] font-bold text-accent-lime uppercase bg-accent-lime/10 px-2 py-0.5 rounded border border-accent-lime/20">{s.growth}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Top Employers */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 space-y-4">
          <div className="border-b border-dark-border pb-3 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-accent-cyan" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">ACTIVE HIRING CHANNELS</h3>
          </div>

          <div className="space-y-3 text-xs">
            {topEmployers.map((emp, idx) => (
              <div key={idx} className="flex justify-between items-center p-2.5 border border-dark-border bg-slate-950/30 rounded">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-300 block">{emp.name}</span>
                  <span className="text-[9px] text-dark-muted block font-mono">{emp.tier} Tier Partner</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-accent-cyan flex items-center gap-1">
                    {emp.openRoles} <span className="text-[9px] text-dark-muted font-sans font-light">roles</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent-cyan" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

    </div>
  );
};

export default JobMarket;
