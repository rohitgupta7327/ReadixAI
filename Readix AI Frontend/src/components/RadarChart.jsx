import React from 'react';
import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';

const RadarChart = ({ 
  data = [] // Format: [{ subject: 'Technical', A: 81, fullMark: 100 }, ...]
}) => {
  return (
    <div className="w-full h-80 bg-dark-card border border-dark-border rounded-md p-4 flex flex-col justify-center items-center relative">
      <div className="absolute top-3 left-4 font-mono text-[10px] tracking-widest text-accent-cyan uppercase">
        READINESS SPECTRUM
      </div>
      
      <ResponsiveContainer width="100%" height="90%">
        <RechartsRadar cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid 
            stroke="#1e293b" 
            strokeWidth={1} 
            gridType="polygon"
          />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Space Mono' }} 
          />
          <PolarRadiusAxis 
            angle={30} 
            domain={[0, 100]} 
            tick={{ fill: '#475569', fontSize: 8, fontFamily: 'Space Mono' }}
            stroke="#1e293b"
          />
          <Radar
            name="Readiness"
            dataKey="A"
            stroke="#00f0ff"
            fill="#00f0ff"
            fillOpacity={0.25}
            strokeWidth={2}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChart;
