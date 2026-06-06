import React, { useState } from 'react';
import { Milestone, CheckCircle2, TrendingUp } from 'lucide-react';
import RoadmapCard from '../components/RoadmapCard';

const Roadmap = () => {
  const [milestones, setMilestones] = useState([
    {
      id: 1,
      month: "Month 1",
      title: "Advanced Databases & SQL Optimization",
      skills: ["SQL", "PostgreSQL", "Query Tuning", "Indexing"],
      bullets: [
        "Master index types: B-Tree, Hash, GIN, and GiST indexes in PostgreSQL.",
        "Practice query plan diagnostics using EXPLAIN and EXPLAIN ANALYZE.",
        "Understand transaction isolation levels, write-ahead logs, and database locks."
      ],
      isCompleted: true
    },
    {
      id: 2,
      month: "Month 2",
      title: "API Design & Containerization foundations",
      skills: ["Node.js", "Express", "Docker", "REST API", "OpenAPI"],
      bullets: [
        "Build secure RESTful APIs with Express, incorporating JWT and rate limiting.",
        "Draft API schemas complying with OpenAPI/Swagger standards.",
        "Dockerize application containers with optimized multi-stage build scripts."
      ],
      isCompleted: true
    },
    {
      id: 3,
      month: "Month 3",
      title: "Cloud infrastructure deployment",
      skills: ["AWS", "IAM", "EC2", "VPC", "RDS"],
      bullets: [
        "Configure secure Amazon Web Services (AWS) VPCs with public/private subnets.",
        "Set up EC2 nodes with security groups and launch relational databases via RDS.",
        "Manage cloud identity controls and access policies with IAM rules."
      ],
      isCompleted: false
    },
    {
      id: 4,
      month: "Month 4",
      title: "Container orchestration & Scaling",
      skills: ["Kubernetes", "Pods", "Deployments", "Ingress"],
      bullets: [
        "Understand Kubernetes architecture: control planes, nodes, and kubelet agents.",
        "Write YAML configurations for Pods, ReplicaSets, and deployments.",
        "Expose services externally using Ingress controllers and load balancers."
      ],
      isCompleted: false
    },
    {
      id: 5,
      month: "Month 5",
      title: "Infrastructure as Code & CI/CD Pipelines",
      skills: ["Terraform", "GitHub Actions", "CI/CD", "Automation"],
      bullets: [
        "Write declarative Terraform state blocks to spin up EC2 and RDS nodes.",
        "Set up GitHub Actions triggers to run unit checks and deploy to AWS.",
        "Manage secret keys and secure parameters within deployment environments."
      ],
      isCompleted: false
    },
    {
      id: 6,
      month: "Month 6",
      title: "Microservices & System Design patterns",
      skills: ["System Design", "Microservices", "Redis", "Kafka", "Caching"],
      bullets: [
        "Master system design scalability: horizontal scaling, proxies, and load balancers.",
        "Design message queues using Kafka for decoupled asynchronous data pipelines.",
        "Integrate Redis memory stores to cache database responses and reduce load times."
      ],
      isCompleted: false
    }
  ]);

  const toggleComplete = (id) => {
    setMilestones(
      milestones.map(m => m.id === id ? { ...m, isCompleted: !m.isCompleted } : m)
    );
  };

  const completedCount = milestones.filter(m => m.isCompleted).length;
  const progressPercent = Math.round((completedCount / milestones.length) * 100);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Overall Progress strip */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 space-y-4 font-mono">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-dark-border pb-3">
          <div className="flex items-center gap-2">
            <Milestone className="w-5 h-5 text-accent-cyan" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">ROADMAP COMPLETION TELEMETRY</h3>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-400">STAGE: <strong className="text-white">{completedCount} / {milestones.length}</strong></span>
            <span className="text-accent-lime font-bold">({progressPercent}% COMPLETED)</span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-dark-border">
            <div 
              className="h-full bg-accent-lime transition-all duration-500 shadow-[0_0_8px_rgba(57,255,20,0.5)]" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <div className="max-w-3xl mx-auto py-4 relative pl-6 md:pl-8 border-l border-dark-border space-y-8">
        {/* Timeline connector running background line */}
        <div className="absolute top-0 bottom-0 left-[23px] w-px bg-dark-border/40 z-0 pointer-events-none" />

        {milestones.map((m) => (
          <RoadmapCard
            key={m.id}
            month={m.month}
            title={m.title}
            skills={m.skills}
            bullets={m.bullets}
            isCompleted={m.isCompleted}
            onToggleComplete={() => toggleComplete(m.id)}
          />
        ))}
      </div>

    </div>
  );
};

export default Roadmap;
