import React, { useState } from 'react';
import { Target, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import CircularProgress from '../components/CircularProgress';
import SkillChip from '../components/SkillChip';

const SkillGap = () => {
  const rolesData = {
    "Backend Developer": {
      readiness: 62,
      yourSkills: [
        { name: "Python", cat: "programming" },
        { name: "SQL", cat: "programming" },
        { name: "JavaScript", cat: "programming" },
        { name: "React", cat: "framework" },
        { name: "Node.js", cat: "framework" },
        { name: "Express", cat: "framework" },
        { name: "Git", cat: "tool" },
        { name: "Docker", cat: "tool" }
      ],
      missingSkills: [
        { name: "AWS", cat: "cloud" },
        { name: "Kubernetes", cat: "cloud" },
        { name: "TypeScript", cat: "programming" },
        { name: "CI/CD", cat: "tool" },
        { name: "System Design", cat: "soft" }
      ],
      priorityList: [
        { skill: "AWS", desc: "Deploy cloud stacks and handle server configuration.", urgency: "Immediate" },
        { skill: "System Design", desc: "Master monolithic vs microservices structure & load balancing.", urgency: "High" },
        { skill: "TypeScript", desc: "Refactor backend API endpoints for strong static typing.", urgency: "Medium" },
        { skill: "Kubernetes", desc: "Manage container scaling pods & load distributions.", urgency: "Medium" },
        { skill: "CI/CD", desc: "Assemble GitHub Actions automation build scripts.", urgency: "Low" }
      ]
    },
    "Data Analyst": {
      readiness: 92,
      yourSkills: [
        { name: "Python", cat: "programming" },
        { name: "SQL", cat: "programming" },
        { name: "JavaScript", cat: "programming" },
        { name: "Pandas", cat: "data" },
        { name: "NumPy", cat: "data" },
        { name: "Matplotlib", cat: "data" },
        { name: "Git", cat: "tool" }
      ],
      missingSkills: [
        { name: "Tableau", cat: "tool" },
        { name: "Excel (Advanced)", cat: "tool" }
      ],
      priorityList: [
        { skill: "Tableau", desc: "Synthesize dynamic dashboard telemetry charts.", urgency: "High" },
        { skill: "Excel (Advanced)", desc: "Build pivot calculations and advanced scripting macros.", urgency: "Medium" }
      ]
    },
    "Data Scientist": {
      readiness: 68,
      yourSkills: [
        { name: "Python", cat: "programming" },
        { name: "SQL", cat: "programming" },
        { name: "Pandas", cat: "data" },
        { name: "NumPy", cat: "data" },
        { name: "Matplotlib", cat: "data" },
        { name: "Git", cat: "tool" }
      ],
      missingSkills: [
        { name: "Scikit-Learn", cat: "data" },
        { name: "PyTorch", cat: "data" },
        { name: "Statistics (Advanced)", cat: "soft" },
        { name: "Data Cleaning Pipelines", cat: "tool" }
      ],
      priorityList: [
        { skill: "Scikit-Learn", desc: "Assemble classical prediction algorithms (regression/RF).", urgency: "Immediate" },
        { skill: "PyTorch", desc: "Understand tensor matrix adjustments & deep learning nets.", urgency: "High" },
        { skill: "Statistics (Advanced)", desc: "Study probability distributions, A/B checks, confidence intervals.", urgency: "Medium" },
        { skill: "Data Cleaning Pipelines", desc: "Assemble automated ETL normalization pipelines.", urgency: "Low" }
      ]
    },
    "Cloud Engineer": {
      readiness: 45,
      yourSkills: [
        { name: "JavaScript", cat: "programming" },
        { name: "Git", cat: "tool" },
        { name: "Docker", cat: "tool" }
      ],
      missingSkills: [
        { name: "AWS", cat: "cloud" },
        { name: "GCP", cat: "cloud" },
        { name: "Kubernetes", cat: "cloud" },
        { name: "Terraform", cat: "tool" },
        { name: "Linux Administration", cat: "soft" },
        { name: "CI/CD", cat: "tool" }
      ],
      priorityList: [
        { skill: "AWS", desc: "Deploy IAM roles, VPC configurations, and basic EC2 sizing.", urgency: "Immediate" },
        { skill: "Terraform", desc: "Master Infrastructure-as-code scripting variables.", urgency: "Immediate" },
        { skill: "Kubernetes", desc: "Handle pod architecture and load balancing.", urgency: "High" },
        { skill: "Linux Administration", desc: "Practice shell scripting, access flags, directory structures.", urgency: "Medium" },
        { skill: "CI/CD", desc: "Assemble automated deployment scripts.", urgency: "Medium" }
      ]
    }
  };

  const [targetRole, setTargetRole] = useState("Backend Developer");
  const activeData = rolesData[targetRole] || rolesData["Backend Developer"];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Selector Dropdown Panel */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div className="flex items-center gap-2.5">
          <Target className="w-5 h-5 text-accent-cyan" />
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">TARGET COMPATIBILITY SELECTOR</h3>
            <p className="text-[10px] text-dark-muted font-sans mt-0.5">Select a role to analyze skill discrepancies</p>
          </div>
        </div>

        <div>
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="bg-slate-950 border border-dark-border rounded px-4 py-2 text-xs font-bold text-white focus:outline-none focus:border-accent-cyan cursor-pointer transition-colors"
          >
            {Object.keys(rolesData).map((role, idx) => (
              <option key={idx} value={role}>{role}</option>
            ))}
          </select>
        </div>
      </section>

      {/* Main Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Columns: Comparative Matrix */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 lg:col-span-2 space-y-6 font-mono">
          <div className="border-b border-dark-border pb-3 flex justify-between items-center">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">SKILL INTERSECTION MATRIX</h3>
            <span className="text-[10px] text-dark-muted uppercase font-bold">{targetRole} Profile</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Staged Skills Column */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-accent-lime flex items-center gap-1.5 border-b border-dark-border pb-2">
                <CheckCircle2 className="w-4.5 h-4.5" /> VERIFIED SKILLS ({activeData.yourSkills.length})
              </span>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {activeData.yourSkills.map((skill, idx) => (
                  <SkillChip key={idx} name={skill.name} category={skill.cat} size="sm" />
                ))}
              </div>
            </div>

            {/* Gap Skills Column */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-accent-red flex items-center gap-1.5 border-b border-dark-border pb-2">
                <AlertCircle className="w-4.5 h-4.5" /> MISSING PREREQUISITES ({activeData.missingSkills.length})
              </span>
              <div className="flex flex-wrap gap-2 pt-1.5">
                {activeData.missingSkills.map((skill, idx) => (
                  <span 
                    key={idx} 
                    className="bg-accent-red/10 border border-accent-red/20 text-accent-red px-2 py-0.5 rounded text-[10px] uppercase font-bold"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* Right Column: Circular Progress Gauge */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center col-span-1 min-h-[260px] font-mono">
          <CircularProgress 
            percentage={activeData.readiness} 
            size={140} 
            strokeWidth={10} 
            color={activeData.readiness >= 80 ? "lime" : activeData.readiness >= 60 ? "cyan" : "red"} 
            subLabel="READINESS"
          />
          <span className="text-[10px] text-dark-muted font-bold mt-4 uppercase tracking-widest text-center">
            {targetRole} Target Compatibility
          </span>
        </section>

      </div>

      {/* Priority Action Track List */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono space-y-4">
        <div className="border-b border-dark-border pb-3">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">PRIORITIZED STUDY ACTION PROTOCOL</h3>
        </div>

        <div className="space-y-3">
          {activeData.priorityList.map((item, idx) => {
            const urgencyColors = {
              Immediate: "text-accent-red bg-accent-red/10 border-accent-red/20",
              High: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20",
              Medium: "text-slate-400 bg-slate-900 border-slate-800",
              Low: "text-dark-muted bg-slate-950 border-dark-border"
            };

            return (
              <div 
                key={idx} 
                className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-3.5 border border-dark-border bg-slate-950/40 rounded hover:border-slate-700 transition-colors"
              >
                <div className="flex gap-3">
                  <span className="text-accent-cyan font-bold text-sm select-none">0{idx + 1}.</span>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-white block">{item.skill}</span>
                    <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded border ${urgencyColors[item.urgency] || urgencyColors.Medium}`}>
                    {item.urgency}
                  </span>
                  <button className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 cursor-pointer">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};

export default SkillGap;
