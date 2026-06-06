import React, { useState } from 'react';
import { Briefcase, ArrowUpRight, TrendingUp, CheckCircle, HelpCircle } from 'lucide-react';

const Careers = () => {
  const [selectedRole, setSelectedRole] = useState(null);

  const careerRoles = [
    {
      title: "Data Analyst",
      match: 92,
      salary: "$85,000 - $110,000",
      demand: "High",
      requiredSkills: ["SQL", "Python", "Pandas", "Matplotlib", "Tableau", "Excel"],
      yourSkills: ["SQL", "Python", "Pandas", "Matplotlib"],
      missingSkills: ["Tableau", "Excel"],
      description: "Analyze complex structured datasets, create reports, and compile business dashboards. Fits your data stack perfectly.",
      companies: ["Google", "Deloitte", "Accenture"]
    },
    {
      title: "Backend Developer",
      match: 85,
      salary: "$105,000 - $140,000",
      demand: "Very High",
      requiredSkills: ["Node.js", "Express", "Python", "SQL", "Docker", "AWS", "Kubernetes", "TypeScript"],
      yourSkills: ["Node.js", "Express", "Python", "SQL", "Docker"],
      missingSkills: ["AWS", "Kubernetes", "TypeScript"],
      description: "Build robust API servers, model database structures, and engineer containerized services. High match with your JS/Python skills.",
      companies: ["Amazon", "Microsoft", "TCS"]
    },
    {
      title: "Cloud Engineer",
      match: 79,
      salary: "$115,000 - $155,000",
      demand: "High",
      requiredSkills: ["AWS", "GCP", "Docker", "Kubernetes", "Linux", "Bash", "Terraform", "CI/CD"],
      yourSkills: ["GCP", "Docker"],
      missingSkills: ["AWS", "Kubernetes", "Linux", "Bash", "Terraform", "CI/CD"],
      description: "Design infrastructure systems, orchestrate deployments, and manage automation workflows. Needs focused DevOps credentials.",
      companies: ["Google", "Amazon", "Wipro"]
    },
    {
      title: "Data Scientist",
      match: 68,
      salary: "$120,000 - $165,000",
      demand: "Moderate",
      requiredSkills: ["Python", "SQL", "Pandas", "NumPy", "Scikit-Learn", "PyTorch", "Statistics", "Data Cleaning"],
      yourSkills: ["Python", "SQL", "Pandas", "NumPy"],
      missingSkills: ["Scikit-Learn", "PyTorch", "Statistics", "Data Cleaning"],
      description: "Compile predictive models, run complex statistical audits, and deploy machine learning pipelines.",
      companies: ["Google", "Microsoft", "Infosys"]
    },
    {
      title: "ML Engineer",
      match: 52,
      salary: "$130,000 - $185,000",
      demand: "High",
      requiredSkills: ["Python", "C++", "PyTorch", "TensorFlow", "CUDA", "LLMs", "Docker", "MLOps"],
      yourSkills: ["Python", "C++", "Docker"],
      missingSkills: ["PyTorch", "TensorFlow", "CUDA", "LLMs", "MLOps"],
      description: "Deploy large language models, optimize tensor matrix executions, and orchestrate automated model deployment cycles.",
      companies: ["Microsoft", "Google", "Amazon"]
    }
  ];

  const getBarColor = (val) => {
    if (val >= 85) return 'bg-accent-lime';
    if (val >= 70) return 'bg-accent-cyan';
    return 'bg-accent-red';
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Introduction Banner */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 font-mono">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">CAREER MATCH INDEX</h3>
          <p className="text-xs text-dark-muted font-sans leading-relaxed">
            AI-generated compatibility indices computed by matching your skill registry against current market demands.
          </p>
        </div>
        <div className="flex items-center gap-2 border border-dark-border bg-slate-950 px-3.5 py-1.5 rounded text-xs">
          <TrendingUp className="w-4 h-4 text-accent-lime" />
          <span className="text-slate-300">TOP MATCH:</span>
          <span className="text-accent-lime font-bold">DATA ANALYST (92%)</span>
        </div>
      </section>

      {/* Main Grid: Roles List + Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Roles List */}
        <section className={`space-y-4 ${selectedRole ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          {careerRoles.map((role, idx) => (
            <div 
              key={idx} 
              className={`bg-dark-card border rounded-md p-5 hover:border-accent-cyan/35 transition-all duration-300 shadow-md ${
                selectedRole?.title === role.title ? 'border-accent-cyan ring-1 ring-accent-cyan/20' : 'border-dark-border'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-4.5 h-4.5 text-accent-cyan" />
                    <h3 className="font-mono text-base font-bold text-white tracking-wide">{role.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-xl">{role.description}</p>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2.5 font-mono min-w-[120px]">
                  <div className="text-xs">
                    <span className="text-dark-muted mr-1">Match:</span>
                    <span className={`font-bold ${role.match >= 85 ? 'text-accent-lime' : role.match >= 70 ? 'text-accent-cyan' : 'text-accent-red'}`}>
                      {role.match}%
                    </span>
                  </div>
                  
                  <div className="w-24 bg-slate-950 rounded-full h-1.5 overflow-hidden border border-dark-border">
                    <div 
                      className={`h-full rounded-full ${getBarColor(role.match)}`} 
                      style={{ width: `${role.match}%` }}
                    />
                  </div>

                  <button
                    onClick={() => setSelectedRole(role)}
                    className="text-[10px] bg-accent-cyan/10 hover:bg-accent-cyan/25 border border-accent-cyan/30 text-accent-cyan px-2.5 py-1 rounded font-bold cursor-pointer transition-colors"
                  >
                    EXPLORE ROLE
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Right Side: Role Detail Panel */}
        {selectedRole && (
          <section className="bg-dark-card border border-accent-cyan/40 rounded-md p-5 font-mono flex flex-col justify-between space-y-6 shadow-xl animate-fadeIn">
            <div className="space-y-5">
              <div className="flex justify-between items-start border-b border-dark-border pb-3">
                <div className="space-y-1">
                  <span className="text-[10px] text-accent-cyan uppercase tracking-widest">Target Path Analysis</span>
                  <h3 className="text-base font-bold text-white tracking-wider uppercase">{selectedRole.title}</h3>
                </div>
                <button 
                  onClick={() => setSelectedRole(null)}
                  className="text-slate-400 hover:text-white text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Stats strip */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-center font-mono">
                <div className="bg-slate-950 border border-dark-border p-2 rounded">
                  <span className="text-dark-muted block">SALARY SCALE</span>
                  <span className="text-white font-bold block mt-1">{selectedRole.salary}</span>
                </div>
                <div className="bg-slate-950 border border-dark-border p-2 rounded">
                  <span className="text-dark-muted block">MARKET DEMAND</span>
                  <span className="text-accent-lime font-bold block mt-1 uppercase">{selectedRole.demand}</span>
                </div>
              </div>

              {/* Skills Analysis */}
              <div className="space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="text-accent-lime font-bold block flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> VERIFIED SKILLS ({selectedRole.yourSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedRole.yourSkills.map((sk, idx) => (
                      <span key={idx} className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-[10px]">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="text-accent-red font-bold block flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> MISSING PREREQUISITES ({selectedRole.missingSkills.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedRole.missingSkills.map((sk, idx) => (
                      <span key={idx} className="bg-accent-red/10 border border-accent-red/20 text-accent-red px-2 py-0.5 rounded text-[10px] uppercase font-bold">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Primary Hiring Partners */}
              <div className="space-y-2 text-xs">
                <span className="text-white font-bold block">HIRING PARTNERS</span>
                <div className="flex gap-2">
                  {selectedRole.companies.map((c, idx) => (
                    <span key={idx} className="bg-slate-950 border border-dark-border px-3 py-1 rounded text-[10px] text-slate-400">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-dark-border">
              <a 
                href="/skill-gap"
                className="w-full py-2.5 bg-accent-cyan hover:bg-cyan-400 text-dark-bg font-bold rounded flex items-center justify-center gap-1 cursor-pointer transition-all text-xs font-mono"
              >
                <span>OPEN GAP ANALYZER</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </section>
        )}

      </div>

    </div>
  );
};

export default Careers;
