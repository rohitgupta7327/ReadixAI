import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  UploadCloud,
  FileCheck,
  Binary,
  Compass,
  Code2,
  UserCheck,
  Briefcase,
  Building2,
  Milestone,
  TrendingUp,
  LineChart,
  MessageSquareCode,
  CalendarDays,
  Menu,
  ChevronLeft
} from 'lucide-react';
import Github from './GithubIcon';

const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navigation = [
    {
      group: "Overview",
      items: [
        { name: "Home Landing", path: "/", icon: Home },
        { name: "Career Cockpit", path: "/dashboard", icon: LayoutDashboard },
        { name: "Profile Upload", path: "/upload", icon: UploadCloud },
        { name: "Progress Tracker", path: "/progress", icon: CalendarDays }
      ]
    },
    {
      group: "Analysis",
      items: [
        { name: "ATS Scorecard", path: "/ats-score", icon: FileCheck },
        { name: "Skill Profiler", path: "/skills", icon: Binary },
        { name: "Gap Analyzer", path: "/skill-gap", icon: Compass }
      ]
    },
    {
      group: "Profiles",
      items: [
        { name: "GitHub Insights", path: "/github", icon: Github },
        { name: "DSA & LeetCode", path: "/leetcode", icon: Code2 },
        { name: "Interview Prep", path: "/interview", icon: UserCheck }
      ]
    },
    {
      group: "Planning",
      items: [
        { name: "Target Roles", path: "/careers", icon: Briefcase },
        { name: "Company Targets", path: "/companies", icon: Building2 },
        { name: "Custom Roadmap", path: "/roadmap", icon: Milestone },
        { name: "Growth Predictor", path: "/prediction", icon: TrendingUp }
      ]
    },
    {
      group: "Guidance",
      items: [
        { name: "Job Market Trends", path: "/job-market", icon: LineChart },
        { name: "Readix Assistant", path: "/chatbot", icon: MessageSquareCode }
      ]
    }
  ];

  return (
    <aside 
      className={`bg-dark-card border-r border-dark-border h-screen sticky top-0 flex flex-col transition-all duration-300 z-30 select-none ${
        collapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between p-4 border-b border-dark-border min-h-[64px]">
        {!collapsed && (
          <div className="font-mono text-lg font-bold tracking-wider flex items-center">
            <span className="text-white">Readix</span>
            <span className="text-accent-cyan ml-1 text-glow-cyan">AI</span>
          </div>
        )}
        {collapsed && (
          <div className="font-mono text-base font-bold text-accent-cyan text-glow-cyan w-full text-center">
            R
          </div>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800/50 cursor-pointer focus:outline-none"
        >
          {collapsed ? <Menu className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-5">
        {navigation.map((group, idx) => (
          <div key={idx} className="space-y-1">
            {!collapsed && (
              <h3 className="font-mono text-[9px] text-dark-muted font-bold uppercase tracking-widest px-2 mb-1.5">
                {group.group}
              </h3>
            )}
            
            <div className="space-y-0.5">
              {group.items.map((item, itemIdx) => (
                <NavLink
                  key={itemIdx}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-3 py-2 rounded text-xs font-mono transition-all duration-200 cursor-pointer ${
                      isActive 
                        ? 'bg-accent-cyan/10 text-accent-cyan border-l-2 border-accent-cyan' 
                        : 'text-slate-400 hover:bg-slate-800/30 hover:text-slate-200'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  {!collapsed && <span className="truncate">{item.name}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Branding */}
      {!collapsed && (
        <div className="p-3 border-t border-dark-border bg-slate-950/20 text-center">
          <p className="text-[9px] font-mono text-dark-muted uppercase tracking-wider">
            YOUR AI CAREER COMMAND CENTER
          </p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
