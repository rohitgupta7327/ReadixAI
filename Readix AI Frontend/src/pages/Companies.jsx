import React from 'react';
import CompanyCard from '../components/CompanyCard';
import { Target, Trophy, ShieldCheck } from 'lucide-react';

const Companies = () => {
  const companiesData = [
    {
      companyName: "Google",
      tier: "Dream",
      readiness: 68,
      strengths: ["Strong Python skills", "Solid analytical modeling background", "Clean basic DS/ML libraries exposure"],
      gaps: ["Missing C++ or advanced Go language requirements", "Lack of complex system design experience", "Below average LeetCode Hard problem solutions count"],
      requirements: ["C++", "System Design", "Python", "Data Structures"]
    },
    {
      companyName: "Microsoft",
      tier: "Dream",
      readiness: 72,
      strengths: ["Adequate JS & Node.js credentials", "Proper Git version control practices", "Highly aligned data engineering portfolio"],
      gaps: ["No direct TypeScript implementation evidence", "Incomplete data structures & algorithms topics", "Lack of C#/.NET experience (optional but preferred)"],
      requirements: ["TypeScript", "Data Structures", "Algorithms", "React"]
    },
    {
      companyName: "Amazon",
      tier: "Dream",
      readiness: 61,
      strengths: ["Basic Docker containerization knowledge", "Proper API modeling with Node/Express", "Strong SQL modeling capabilities"],
      gaps: ["No AWS experience (highly critical)", "Incomplete understanding of cloud networks & IAM", "Lack of CI/CD pipeline building knowledge"],
      requirements: ["AWS", "Docker", "Node.js", "Kubernetes"]
    },
    {
      companyName: "Deloitte",
      tier: "Target",
      readiness: 88,
      strengths: ["Strong business intelligence analyst profile", "Highly structured Agile workflow understanding", "Fluent SQL writing capabilities"],
      gaps: ["Lack of Python automation scripting experience", "Missing advanced Tableau dashboards in portfolio"],
      requirements: ["SQL", "Agile", "Excel", "Tableau"]
    },
    {
      companyName: "Accenture",
      tier: "Target",
      readiness: 84,
      strengths: ["Broad full stack Javascript knowledge", "Proper documentation structures", "AWS Cloud Practitioner staged credential"],
      gaps: ["Lack of database sharding or advanced SQL queries"],
      requirements: ["React", "SQL", "Git", "AWS"]
    },
    {
      companyName: "TCS",
      tier: "Safe",
      readiness: 94,
      strengths: ["Surpasses core full stack programming benchmarks", "Proper version control evidence", "Solid problem solving scores"],
      gaps: ["No significant gaps relative to entry-level criteria"],
      requirements: ["Python", "SQL", "Git", "React"]
    },
    {
      companyName: "Infosys",
      tier: "Safe",
      readiness: 92,
      strengths: ["Good JavaScript, Node, and Python background", "Clear analytical dashboard experience"],
      gaps: ["No major gaps for general entry-level track"],
      requirements: ["JavaScript", "HTML/CSS", "SQL", "Python"]
    },
    {
      companyName: "Wipro",
      tier: "Safe",
      readiness: 91,
      strengths: ["Excellent basic programming competency", "Documented cloud foundations knowledge"],
      gaps: ["No major gaps relative to core requisites"],
      requirements: ["SQL", "Java/Python", "Git", "Docker"]
    },
    {
      companyName: "Capgemini",
      tier: "Safe",
      readiness: 87,
      strengths: ["Proper web dev basics (React, CSS, JS)", "Staged API creation portfolio"],
      gaps: ["Lack of containerized microservices knowledge"],
      requirements: ["React", "JavaScript", "SQL", "Node.js"]
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Target company details banner */}
      <section className="grid grid-cols-1 md:grid-cols-3 border border-dark-border bg-dark-card rounded font-mono p-4 text-center divide-y md:divide-y-0 md:divide-x divide-dark-border">
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <Trophy className="w-5 h-5 text-accent-cyan" />
          <span className="text-xl font-bold text-white">3 Dream</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">TARGET TIERS</span>
        </div>
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <Target className="w-5 h-5 text-accent-lime" />
          <span className="text-xl font-bold text-accent-lime">88% Max</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">DELOITTE READINESS</span>
        </div>
        <div className="p-2 flex flex-col justify-center items-center gap-1">
          <ShieldCheck className="w-5 h-5 text-accent-lime" />
          <span className="text-xl font-bold text-white">4 Cleared</span>
          <span className="text-[9px] text-dark-muted uppercase tracking-widest">SAFE COMPANIES (&gt;85%)</span>
        </div>
      </section>

      {/* Grid Layout of Target Companies */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companiesData.map((company, idx) => (
          <CompanyCard
            key={idx}
            companyName={company.companyName}
            tier={company.tier}
            readiness={company.readiness}
            strengths={company.strengths}
            gaps={company.gaps}
            requirements={company.requirements}
          />
        ))}
      </section>

    </div>
  );
};

export default Companies;
