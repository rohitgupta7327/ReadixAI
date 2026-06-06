import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Code2, Users, AlertTriangle, ArrowRight } from 'lucide-react';
import Github from '../components/GithubIcon';
import StatCard from '../components/StatCard';
import SkillChip from '../components/SkillChip';

const Dashboard = () => {
  const navigate = useNavigate();

  const careerMatches = [
    { name: "Data Analyst", match: 92 },
    { name: "Backend Dev", match: 85 },
    { name: "Data Scientist", match: 68 },
    { name: "ML Engineer", match: 52 }
  ];

  const currentSkills = [
    { name: "React", cat: "framework" },
    { name: "Node.js", cat: "framework" },
    { name: "Python", cat: "programming" },
    { name: "SQL", cat: "programming" },
    { name: "Git", cat: "tool" },
    { name: "Docker", cat: "tool" },
    { name: "Pandas", cat: "data" }
  ];

  const missingSkills = [
    { name: "AWS", cat: "cloud" },
    { name: "Kubernetes", cat: "cloud" },
    { name: "System Design", cat: "soft" },
    { name: "CI/CD", cat: "tool" },
    { name: "TypeScript", cat: "programming" }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* 4 Stat Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="ATS SCORECARD"
          value="78 / 100"
          change="+4.2%"
          isPositive={true}
          icon={FileText}
          color="lime"
          onClick={() => navigate('/ats-score')}
        />
        <StatCard
          title="GITHUB SCORE"
          value="83 %"
          change="+1.5%"
          isPositive={true}
          icon={Github}
          color="cyan"
          onClick={() => navigate('/github')}
        />
        <StatCard
          title="DSA READINESS"
          value="72 %"
          change="-0.8%"
          isPositive={false}
          icon={Code2}
          color="cyan"
          onClick={() => navigate('/leetcode')}
        />
        <StatCard
          title="INTERVIEW SCORE"
          value="76 %"
          change="+3.0%"
          isPositive={true}
          icon={Users}
          color="lime"
          onClick={() => navigate('/interview')}
        />
      </section>

      {/* Main Grid: Career Matches + Skills Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Career Matches */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col justify-between lg:col-span-2">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-dark-border pb-3">
              <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase">CAREER MATCH INDEX</h3>
              <button 
                onClick={() => navigate('/careers')}
                className="text-accent-cyan hover:underline font-mono text-[10px] uppercase flex items-center gap-1 cursor-pointer"
              >
                <span>EXPLORE ALL ROLES</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-5 py-2 font-mono">
              {careerMatches.map((role, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-bold">{role.name}</span>
                    <span className={role.match >= 80 ? 'text-accent-lime' : role.match >= 65 ? 'text-accent-cyan' : 'text-accent-red'}>
                      {role.match}% Match
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-dark-border">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        role.match >= 80 ? 'bg-accent-lime' : role.match >= 65 ? 'bg-accent-cyan' : 'bg-accent-red'
                      }`}
                      style={{ width: `${role.match}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-950/40 border border-dark-border rounded p-4.5 mt-6 font-mono text-xs flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-white font-bold block">ROADMAP PROGRESS: STAGE 3/6</span>
              <span className="text-slate-400 block text-[10px]">Complete next 2 tasks to unlock Google readiness criteria.</span>
            </div>
            <button 
              onClick={() => navigate('/roadmap')}
              className="bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan text-accent-cyan px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer"
            >
              RESUME STUDY
            </button>
          </div>
        </section>

        {/* Right Column: Skills Cloud & Alerts */}
        <section className="space-y-6">
          
          {/* Skills Cloud */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5">
            <div className="flex justify-between items-center border-b border-dark-border pb-3 mb-4">
              <h3 className="font-mono text-sm font-bold text-white tracking-wider uppercase">CURRENT SKILLS</h3>
              <button
                onClick={() => navigate('/skills')}
                className="text-slate-400 hover:text-white font-mono text-[10px] uppercase"
              >
                EDIT
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {currentSkills.map((skill, idx) => (
                <SkillChip key={idx} name={skill.name} category={skill.cat} />
              ))}
            </div>
          </div>

          {/* Missing Skills Alerts */}
          <div className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-red">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3 mb-4 text-accent-red">
              <AlertTriangle className="w-4 h-4" />
              <h3 className="font-mono text-sm font-bold tracking-wider uppercase">SKILL DEFICITS</h3>
            </div>
            <div className="space-y-3 font-mono">
              <p className="text-slate-400 text-[11px] leading-relaxed">
                Critical missing skills detected for the target <strong className="text-white">Backend Dev</strong> position:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {missingSkills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="bg-accent-red/10 border border-accent-red/30 text-accent-red px-2 py-0.5 rounded text-[10px] uppercase font-bold"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
              <button 
                onClick={() => navigate('/skill-gap')}
                className="w-full mt-2 text-center text-accent-cyan hover:underline text-[10px] uppercase font-bold cursor-pointer"
              >
                ANALYZE SKILL GAPS
              </button>
            </div>
          </div>

        </section>

      </div>

    </div>
  );
};

export default Dashboard;
