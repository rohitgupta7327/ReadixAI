import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Terminal, ArrowRight, Shield, Cpu, Code2, 
  LineChart, MessageSquareCode, Milestone, Briefcase 
} from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const [typedRole, setTypedRole] = useState('');
  const roles = ['Software Engineer', 'Data Scientist', 'ML Engineer', 'Product Manager', 'Cloud Architect'];
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    const currentFullWord = roles[roleIdx];
    let timer;
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedRole(currentFullWord.substring(0, charIdx - 1));
        setCharIdx(charIdx - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedRole(currentFullWord.substring(0, charIdx + 1));
        setCharIdx(charIdx + 1);
      }, 100);
    }

    if (!isDeleting && charIdx === currentFullWord.length) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait before deleting
    } else if (isDeleting && charIdx === 0) {
      setIsDeleting(false);
      setRoleIdx((roleIdx + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIdx, isDeleting, roleIdx]);

  const modules = [
    { name: "Career Cockpit", desc: "Consolidated analytics dashboard of your overall readiness.", icon: Cpu },
    { name: "Profile Upload", desc: "Drag-and-drop resume ingestion and analytics initialization.", icon: Terminal },
    { name: "ATS Scorecard", desc: "Interactive resume check with spelling, verb density & scoring.", icon: Shield },
    { name: "Skill Profiler", desc: "Auto-extracted categorizations & manual tag additions.", icon: Code2 },
    { name: "Gap Analyzer", desc: "Comparison matrix showing missing targets against roles.", icon: Milestone },
    { name: "Target Roles", desc: "Career match calculations and criteria exploration.", icon: Briefcase },
    { name: "Company Targets", desc: "Tailored readiness breakdowns for Google, Amazon, Microsoft, and more.", icon: Briefcase },
    { name: "GitHub Insights", desc: "Commit frequency analyzer and repo language breakdowns.", icon: Code2 },
    { name: "LeetCode & DSA", desc: "Visualized question difficulty ring charts and score trackers.", icon: Code2 },
    { name: "Interview Prep", desc: "Multidimensional radar charts evaluating technical and communication skills.", icon: Shield },
    { name: "Custom Roadmap", desc: "Curated 6-month vertical timeline of skills & checklist milestones.", icon: Milestone },
    { name: "Growth Predictor", desc: "Study simulator charting target roles & hours to goals.", icon: LineChart },
    { name: "Job Market Trends", desc: "Live in-demand skills bar chart & salary statistics.", icon: LineChart },
    { name: "Readix Assistant", desc: "Interactive AI terminal chatbot specialized in career coaching.", icon: MessageSquareCode },
    { name: "Progress Tracker", desc: "GitHub-style weekly contribution tracker & history charts.", icon: LineChart },
  ];

  return (
    <div className="flex-1 overflow-y-auto cyber-grid py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Hero Section */}
        <section className="text-center py-10 space-y-6 relative">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded border border-accent-cyan/30 bg-accent-cyan/10 font-mono text-xs text-accent-cyan mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span>NODE ACTIVE: PROTOCOL V2.6.4</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-mono tracking-tight text-white leading-tight">
            Readix<span className="text-accent-cyan text-glow-cyan">AI</span>
            <span className="block text-2xl md:text-3xl mt-4 text-slate-400 font-sans font-light">
              Your AI Career Command Center
            </span>
          </h1>

          <div className="h-10 flex items-center justify-center font-mono text-xl md:text-2xl text-accent-lime font-bold">
            <span>Targeting:&nbsp;</span>
            <span className="border-r-2 border-accent-lime pr-1 animate-pulse">{typedRole}</span>
          </div>

          <p className="max-w-xl mx-auto text-slate-400 text-sm md:text-base leading-relaxed">
            Ingest your credentials, map skill discrepancies against enterprise standards, analyze coding profiles, and generate customized roadmaps using our AI intelligence.
          </p>

          <div className="pt-6">
            <button
              onClick={() => navigate('/upload')}
              className="relative inline-flex items-center gap-2 bg-accent-cyan hover:bg-cyan-400 text-dark-bg font-mono font-bold text-sm px-6 py-3 rounded cursor-pointer transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:shadow-[0_0_25px_rgba(0,240,255,0.6)]"
            >
              <span>ANALYZE MY PROFILE</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Stats strip */}
        <section className="grid grid-cols-3 border border-dark-border bg-dark-card rounded font-mono p-4 text-center divide-x divide-dark-border">
          <div className="p-2">
            <div className="text-xl md:text-3xl font-bold text-accent-cyan">10K+</div>
            <div className="text-[10px] text-dark-muted mt-1 uppercase tracking-widest">ACTIVE USERS</div>
          </div>
          <div className="p-2">
            <div className="text-xl md:text-3xl font-bold text-accent-lime">50+</div>
            <div className="text-[10px] text-dark-muted mt-1 uppercase tracking-widest">COMPANIES TRACKED</div>
          </div>
          <div className="p-2">
            <div className="text-xl md:text-3xl font-bold text-white">15+</div>
            <div className="text-[10px] text-dark-muted mt-1 uppercase tracking-widest">CAREER MODULES</div>
          </div>
        </section>

        {/* Core Modules Grid */}
        <section className="space-y-6">
          <div className="text-center md:text-left border-b border-dark-border pb-3 font-mono">
            <h2 className="text-sm uppercase tracking-widest text-slate-400">15 CORE COMMAND CHANNELS</h2>
            <p className="text-xs text-dark-muted mt-1">Deep analysis metrics loaded on demand</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((mod, index) => (
              <div 
                key={index} 
                className="bg-dark-card border border-dark-border rounded p-5 hover:border-accent-cyan/30 transition-all duration-200 group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
                      MOD-{(index + 1).toString().padStart(2, '0')}
                    </span>
                    <mod.icon className="w-4 h-4 text-dark-muted group-hover:text-accent-cyan transition-colors" />
                  </div>
                  <h3 className="font-mono font-bold text-white tracking-wide text-sm">{mod.name}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{mod.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Landing;
