import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import SkillChip from './SkillChip';

const RoadmapCard = ({
  month,
  title,
  skills = [],
  bullets = [],
  isCompleted = false,
  onToggleComplete
}) => {
  return (
    <div className={`relative border ${isCompleted ? 'border-accent-lime/30 bg-accent-lime/5' : 'border-dark-border bg-dark-card'} rounded-md p-5 transition-all duration-300 shadow-md group hover:border-accent-cyan/30`}>
      {/* Connector dots for visual timeline alignment */}
      <div className={`absolute top-6 -left-[27px] w-3 h-3 rounded-full border-2 ${isCompleted ? 'bg-accent-lime border-accent-lime shadow-[0_0_8px_rgba(57,255,20,0.6)]' : 'bg-dark-bg border-dark-border'} z-10`} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded border border-accent-cyan/20">
            {month}
          </span>
          <h3 className="text-lg font-bold text-white tracking-wide mt-2 font-mono">
            {title}
          </h3>
        </div>

        <button
          onClick={onToggleComplete}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded text-xs font-mono border cursor-pointer select-none transition-all duration-200 ${
            isCompleted 
              ? 'bg-accent-lime/10 border-accent-lime text-accent-lime' 
              : 'bg-transparent border-dark-border text-slate-400 hover:border-slate-500 hover:text-white'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>COMPLETED</span>
            </>
          ) : (
            <>
              <Circle className="w-4 h-4" />
              <span>MARK COMPLETE</span>
            </>
          )}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {skills.map((skill, index) => (
          <SkillChip key={index} name={skill} category="tool" size="sm" />
        ))}
      </div>

      <ul className="space-y-2 text-sm text-slate-300">
        {bullets.map((bullet, index) => (
          <li key={index} className="flex items-start gap-2">
            <span className="text-accent-cyan text-xs mt-1">›</span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RoadmapCard;
