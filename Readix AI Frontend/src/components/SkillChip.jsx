import React from 'react';
import { X } from 'lucide-react';

const SkillChip = ({
  name,
  category = 'programming', // 'programming' | 'framework' | 'cloud' | 'tool' | 'soft' | 'data'
  onDelete,
  size = 'md'
}) => {
  const categoryStyles = {
    programming: {
      bg: 'bg-blue-950/40',
      border: 'border-blue-500/30',
      text: 'text-blue-400',
      dot: 'bg-blue-400'
    },
    framework: {
      bg: 'bg-purple-950/40',
      border: 'border-purple-500/30',
      text: 'text-purple-400',
      dot: 'bg-purple-400'
    },
    cloud: {
      bg: 'bg-orange-950/40',
      border: 'border-orange-500/30',
      text: 'text-orange-400',
      dot: 'bg-orange-400'
    },
    tool: {
      bg: 'bg-cyan-950/40',
      border: 'border-cyan-500/30',
      text: 'text-cyan-400',
      dot: 'bg-cyan-400'
    },
    soft: {
      bg: 'bg-emerald-950/40',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400',
      dot: 'bg-emerald-400'
    },
    data: {
      bg: 'bg-yellow-950/40',
      border: 'border-yellow-500/30',
      text: 'text-yellow-400',
      dot: 'bg-yellow-400'
    }
  };

  const style = categoryStyles[category] || categoryStyles.programming;
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs';

  return (
    <div className={`inline-flex items-center gap-2 rounded border ${style.bg} ${style.border} ${style.text} ${padding} font-mono transition-all duration-200 hover:border-accent-cyan/35 hover:shadow-[0_0_8px_rgba(0,240,255,0.05)]`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      <span>{name}</span>
      {onDelete && (
        <button 
          onClick={onDelete}
          className="hover:text-white transition-colors cursor-pointer ml-1 focus:outline-none"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};

export default SkillChip;
