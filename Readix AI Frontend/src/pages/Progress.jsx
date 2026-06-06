import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';
import { CalendarDays, Trophy, BookOpen, CheckSquare, Target } from 'lucide-react';
import HeatMap from '../components/HeatMap';

const Progress = () => {
  // Recharts readiness over time
  const timelineData = [
    { week: 'Wk 1', readiness: 42 },
    { week: 'Wk 2', readiness: 50 },
    { week: 'Wk 3', readiness: 58 },
    { week: 'Wk 4', readiness: 65 },
    { week: 'Wk 5', readiness: 71 },
    { week: 'Wk 6', readiness: 76 }
  ];

  const thisWeekTasks = [
    { title: "Review index query strategies in Postgres", done: true },
    { title: "Draft multi-stage optimized Docker files", done: true },
    { title: "Complete AWS IAM access management module", done: false },
    { title: "Solve 5 LeetCode medium stack questions", done: false }
  ];

  const nextWeekTasks = [
    { title: "Establish AWS VPC private subnets network layout", done: false },
    { title: "Configure EC2 security groups rules & launch RDS nodes", done: false },
    { title: "Master Kubernetes core architecture (Kubelet, API server)", done: false }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Metrics Banner */}
      <section className="grid grid-cols-1 md:grid-cols-3 border border-dark-border bg-dark-card rounded font-mono p-4 text-center divide-y md:divide-y-0 md:divide-x divide-dark-border">
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <BookOpen className="w-5 h-5 text-accent-cyan" />
          <span className="text-xl font-bold text-white">19 Skills</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">VERIFIED COMPLETE</span>
        </div>
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <Trophy className="w-5 h-5 text-accent-lime" />
          <span className="text-xl font-bold text-accent-lime">4 Projects</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">PORTFOLIO DEMONSTRATIONS</span>
        </div>
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <CalendarDays className="w-5 h-5 text-white" />
          <span className="text-xl font-bold text-white">124 Hours</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">TOTAL LEARNING VELOCITY</span>
        </div>
      </section>

      {/* Heatmap Section */}
      <section>
        <HeatMap 
          title="WEEKLY ACTIVITY MAP"
          subtitle="Interactive contribution frequency indexing commits, submissions, and hours"
          color="lime"
        />
      </section>

      {/* Growth Chart & Task List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Growth Line Chart */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono h-80 flex flex-col justify-between lg:col-span-2">
          <div className="border-b border-dark-border pb-2.5 mb-2 flex justify-between items-center">
            <span className="text-xs font-bold text-white uppercase tracking-wider">READINESS PATH DEVELOPMENT</span>
            <span className="text-[9px] text-dark-muted uppercase font-bold">Historical Index</span>
          </div>

          <div className="flex-1 w-full mt-2">
            <ResponsiveContainer width="100%" height="95%">
              <LineChart data={timelineData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#162035" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} stroke="#1e293b" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d121f', borderColor: '#162035', color: '#fff', fontFamily: 'Space Mono', fontSize: 11 }}
                  labelStyle={{ fontWeight: 'bold', color: '#00f0ff' }}
                />
                <Line type="monotone" dataKey="readiness" stroke="#00f0ff" strokeWidth={2.5} dot={{ fill: '#00f0ff', r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Task Lists Checklists */}
        <section className="space-y-6">
          
          {/* This Week */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5 font-mono">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3 mb-4 text-accent-cyan">
              <CheckSquare className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wider">THIS WEEK TASK LOG</h3>
            </div>
            
            <div className="space-y-3 font-sans text-xs">
              {thisWeekTasks.map((t, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={t.done}
                    readOnly
                    className="mt-0.5 rounded bg-slate-950 border-dark-border text-accent-cyan focus:ring-0 cursor-not-allowed"
                  />
                  <span className={t.done ? 'text-slate-500 line-through' : 'text-slate-300'}>
                    {t.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Next Week */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5 font-mono">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3 mb-4 text-accent-lime">
              <Target className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-wider">NEXT WEEK OUTLOOK</h3>
            </div>

            <div className="space-y-3 font-sans text-xs">
              {nextWeekTasks.map((t, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <span className="text-slate-600 select-none">□</span>
                  <span className="text-slate-300">
                    {t.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </section>

      </div>

    </div>
  );
};

export default Progress;
