import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, Terminal } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  // Helper to map route paths to page titles
  const getPageTitle = (path) => {
    switch (path) {
      case '/': return 'SYSTEM LANDING';
      case '/dashboard': return 'CAREER COCKPIT / OVERVIEW';
      case '/upload': return 'PROFILE INGESTION PROTOCOL';
      case '/ats-score': return 'ATS MATRIX ANALYSIS';
      case '/skills': return 'SKILLS DIRECTORY & ALIGNED DATABASE';
      case '/careers': return 'CAREER PATH MATCH COMPARATOR';
      case '/skill-gap': return 'SKILL GAP ANALYSIS MATRIX';
      case '/companies': return 'COMPANY READINESS TARGET GRID';
      case '/github': return 'GITHUB REPOSITORY PROFILER';
      case '/leetcode': return 'DSA PERFORMANCE OVERVIEW';
      case '/roadmap': return 'CAREER EXCELLENCE ROADMAP';
      case '/prediction': return 'GROWTH & READINESS SIMULATOR';
      case '/job-market': return 'REGIONAL JOB MARKET INDEX';
      case '/chatbot': return 'READIX ASSISTANT TERMINAL';
      case '/progress': return 'WEEKLY ACTIVITY & MILESTONES';
      case '/interview': return 'INTERVIEW SPECTRUM READINESS';
      default: return 'READIX AI COMMAND NODE';
    }
  };

  return (
    <header className="bg-dark-card border-b border-dark-border h-16 px-6 flex items-center justify-between z-20 select-none sticky top-0">
      {/* Breadcrumb / Page Identifier */}
      <div className="flex items-center gap-3">
        <Terminal className="w-4 h-4 text-accent-cyan text-glow-cyan" />
        <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
          NODE://
        </span>
        <span className="font-mono text-sm font-bold text-white tracking-widest text-glow-cyan">
          {getPageTitle(location.pathname)}
        </span>
      </div>

      {/* Utilities & User Block */}
      <div className="flex items-center gap-6">
        {/* Terminal Input Bar */}
        <div className="hidden md:flex items-center gap-2 bg-slate-950 border border-dark-border rounded px-3 py-1.5 w-64">
          <Search className="w-3.5 h-3.5 text-dark-muted" />
          <input 
            type="text" 
            placeholder="Search commands..." 
            className="bg-transparent border-none text-xs font-mono focus:outline-none text-white w-full placeholder:text-slate-600"
          />
        </div>

        {/* Readiness Badge */}
        <div className="flex items-center gap-2 border border-dark-border bg-slate-950/40 rounded px-2.5 py-1">
          <span className="font-mono text-[9px] text-dark-muted uppercase tracking-wider">
            Overall Readiness
          </span>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            <span className="font-mono text-xs font-bold text-accent-cyan">76%</span>
          </div>
        </div>

        {/* System alerts */}
        <button className="text-slate-400 hover:text-white relative cursor-pointer focus:outline-none">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-accent-red rounded-full" />
        </button>

        {/* Divider */}
        <div className="w-px h-6 bg-dark-border" />

        {/* User profile */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop" 
              alt="User profile" 
              className="w-8 h-8 rounded border border-dark-border object-cover"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-accent-lime border-2 border-dark-card rounded-full" />
          </div>
          <div className="hidden lg:flex flex-col">
            <span className="font-mono text-xs font-bold text-white leading-none">Alex Mercer</span>
            <span className="font-mono text-[9px] text-accent-cyan mt-0.5 leading-none">Job Seeker</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
