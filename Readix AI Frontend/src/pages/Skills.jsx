import React, { useState } from 'react';
import { Plus, BookOpen, AlertCircle } from 'lucide-react';
import SkillChip from '../components/SkillChip';

const Skills = () => {
  // Set up initial skills in state
  const [skills, setSkills] = useState([
    { name: "Python", category: "programming" },
    { name: "SQL", category: "programming" },
    { name: "JavaScript", category: "programming" },
    { name: "C++", category: "programming" },
    
    { name: "React", category: "framework" },
    { name: "Node.js", category: "framework" },
    { name: "Express", category: "framework" },
    { name: "Django", category: "framework" },
    
    { name: "AWS", category: "cloud" },
    { name: "GCP", category: "cloud" },
    
    { name: "Pandas", category: "data" },
    { name: "NumPy", category: "data" },
    { name: "Matplotlib", category: "data" },
    
    { name: "Git", category: "tool" },
    { name: "Docker", category: "tool" },
    { name: "VS Code", category: "tool" },
    
    { name: "Technical Writing", category: "soft" },
    { name: "Agile Development", category: "soft" },
    { name: "Problem Solving", category: "soft" }
  ]);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('programming');

  const categories = [
    { id: "programming", label: "Programming Languages" },
    { id: "framework", label: "Frameworks & Libraries" },
    { id: "cloud", label: "Cloud & Infrastructure" },
    { id: "data", label: "Data Science & ML" },
    { id: "tool", label: "Tools & Utilities" },
    { id: "soft", label: "Soft Skills" }
  ];

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    // Check if skill already exists
    if (skills.some(s => s.name.toLowerCase() === newSkillName.trim().toLowerCase())) {
      setNewSkillName('');
      return;
    }

    const newSkill = {
      name: newSkillName.trim(),
      category: newSkillCategory
    };

    setSkills([...skills, newSkill]);
    setNewSkillName('');
  };

  const handleDeleteSkill = (nameToDelete) => {
    setSkills(skills.filter(s => s.name !== nameToDelete));
  };

  const getSkillsByCategory = (catId) => {
    return skills.filter(s => s.category === catId);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Top action grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Manual Skill Injection Form */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono col-span-1 h-fit">
          <div className="border-b border-dark-border pb-3 mb-4">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">MANUAL SKILL INJECTION</h3>
            <p className="text-[10px] text-dark-muted mt-0.5">Force inject skill tokens into active profile</p>
          </div>

          <form onSubmit={handleAddSkill} className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-400 uppercase tracking-widest text-[9px] block">Skill Name</label>
              <input 
                type="text"
                value={newSkillName}
                onChange={e => setNewSkillName(e.target.value)}
                placeholder="e.g. Kubernetes"
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-slate-400 uppercase tracking-widest text-[9px] block">Skill Category</label>
              <select
                value={newSkillCategory}
                onChange={e => setNewSkillCategory(e.target.value)}
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
              >
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-accent-cyan hover:bg-cyan-400 text-dark-bg font-bold rounded flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all font-mono text-[11px]"
            >
              <Plus className="w-4 h-4" />
              <span>INJECT SKILL</span>
            </button>
          </form>
        </section>

        {/* Data summary */}
        <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono lg:col-span-2 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-dark-border pb-3">
              <BookOpen className="w-5 h-5 text-accent-cyan" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">AUTO-DETECTION METADATA</h3>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed font-sans">
              The skill extractor parsing algorithms categorized your staged profile content. Below you can view verified skill tokens classified under custom tags. Missing skills required for your desired targets can be manually registered.
            </p>
          </div>

          <div className="flex items-center gap-2.5 border border-dark-border bg-slate-950/40 rounded p-3 text-[11px] mt-4 font-mono text-slate-400">
            <AlertCircle className="w-4 h-4 text-accent-cyan flex-shrink-0" />
            <span>Deleting verified tokens will temporarily affect matching scores on Dashboard modules until re-analyzed.</span>
          </div>
        </section>

      </div>

      {/* Skills Matrix Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(cat => {
          const categorySkills = getSkillsByCategory(cat.id);
          return (
            <div key={cat.id} className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col h-60">
              <div className="border-b border-dark-border pb-3 mb-4 font-mono flex justify-between items-center">
                <span className="text-xs font-bold text-white uppercase tracking-wider">{cat.label}</span>
                <span className="text-[10px] text-dark-muted">({categorySkills.length})</span>
              </div>
              <div className="flex-1 overflow-y-auto pr-1 space-y-1.5">
                {categorySkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {categorySkills.map((skill, idx) => (
                      <SkillChip
                        key={idx}
                        name={skill.name}
                        category={skill.category}
                        onDelete={() => handleDeleteSkill(skill.name)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-center">
                    <span className="text-[10px] text-dark-muted font-mono uppercase tracking-widest">
                      No skill tokens detected
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </section>

    </div>
  );
};

export default Skills;
