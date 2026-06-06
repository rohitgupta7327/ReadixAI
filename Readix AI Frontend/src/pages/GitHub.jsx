import React, { useState } from 'react';
import { Play, GitFork, Star, GitCommit, Award, BookOpen } from 'lucide-react';
import Github from '../components/GithubIcon';
import HeatMap from '../components/HeatMap';

const GitHub = () => {
  const [username, setUsername] = useState('alexmercer');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(true);

  const mockReport = {
    score: 83,
    repos: 24,
    commitsThisYear: 342,
    stars: 12,
    languages: [
      { name: "JavaScript", percent: 45, color: "bg-yellow-400" },
      { name: "Python", percent: 35, color: "bg-blue-500" },
      { name: "HTML/CSS", percent: 15, color: "bg-orange-500" },
      { name: "Shell", percent: 5, color: "bg-green-500" }
    ],
    strengths: [
      "Consistent commit schedule (commits recorded on 180+ days this year).",
      "High modularity in repositories (average repo length is less than 500 lines).",
      "Correct inclusion of READMEs and licenses in 90% of repositories."
    ],
    weaknesses: [
      "Lack of active unit tests across major repositories (no Jest/PyTest files found).",
      "Fewer than 3 repositories containing collaborative actions (no Pull Request activity).",
      "Absence of CI/CD integration configurations (no .github/workflows directory)."
    ]
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    setIsAnalyzing(true);
    setShowResults(false);

    // Simulate API analyzing wait
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);
    }, 1500);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {/* Top Input Bar */}
      <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono">
        <div className="border-b border-dark-border pb-3 mb-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">GITHUB PROFILE COMPATIBILITY CHECK</h3>
          <p className="text-[10px] text-dark-muted font-sans mt-0.5">Enter a handle to index repo metadata</p>
        </div>

        <form onSubmit={handleAnalyze} className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative flex items-center bg-slate-950 border border-dark-border rounded">
            <Github className="absolute left-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. github_username"
              className="w-full bg-transparent pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={isAnalyzing}
            className="bg-accent-cyan hover:bg-cyan-400 text-dark-bg px-6 py-2.5 rounded font-bold text-xs tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-[0_0_10px_rgba(0,240,255,0.2)] transition-all"
          >
            {isAnalyzing ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-dark-bg border-t-transparent rounded-full animate-spin" />
                <span>INDEXING...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>ANALYZE HANDLE</span>
              </>
            )}
          </button>
        </form>
      </section>

      {/* Results Display */}
      {showResults && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Metrics Block */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 font-mono">
            
            {/* Score box */}
            <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col items-center justify-center text-center">
              <Award className="w-8 h-8 text-accent-cyan mb-2" />
              <span className="text-[9px] text-dark-muted uppercase tracking-widest block">GitHub Rating</span>
              <span className="text-3xl font-bold text-accent-cyan mt-1 block">{mockReport.score}%</span>
              <span className="text-[10px] text-slate-400 mt-2 block border border-dark-border px-2 py-0.5 bg-slate-950 rounded">LEVEL 3 CODER</span>
            </div>

            {/* Repos/Commits */}
            <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start text-dark-muted">
                <span className="text-[9px] uppercase tracking-widest">REPOSITORIES</span>
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <div className="text-2xl font-bold text-white mt-2">{mockReport.repos}</div>
              <span className="text-[9px] text-accent-cyan uppercase tracking-wider block">Indexed Node Subsections</span>
            </div>

            <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start text-dark-muted">
                <span className="text-[9px] uppercase tracking-widest">COMMITS YTD</span>
                <GitCommit className="w-4.5 h-4.5" />
              </div>
              <div className="text-2xl font-bold text-accent-lime mt-2">+{mockReport.commitsThisYear}</div>
              <span className="text-[9px] text-dark-muted uppercase tracking-wider block">Average: 0.9 Commits/Day</span>
            </div>

            <div className="bg-dark-card border border-dark-border rounded-md p-5 flex flex-col justify-between h-36">
              <div className="flex justify-between items-start text-dark-muted">
                <span className="text-[9px] uppercase tracking-widest">STARS EARNED</span>
                <Star className="w-4.5 h-4.5" />
              </div>
              <div className="text-2xl font-bold text-white mt-2">{mockReport.stars}</div>
              <span className="text-[9px] text-accent-cyan uppercase tracking-wider block">1 Forked Repository</span>
            </div>

          </div>

          {/* Languages & Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Top Languages */}
            <section className="bg-dark-card border border-dark-border rounded-md p-5 font-mono h-fit">
              <div className="border-b border-dark-border pb-3 mb-4">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">DEVELOPER LANGUAGES SPECTRUM</h3>
              </div>

              <div className="space-y-4">
                {mockReport.languages.map((lang, idx) => (
                  <div key={idx} className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-300 font-bold">{lang.name}</span>
                      <span className="text-dark-muted">{lang.percent}%</span>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-dark-border">
                      <div className={`h-full rounded-full ${lang.color}`} style={{ width: `${lang.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Heatmap (span 2) */}
            <div className="lg:col-span-2">
              <HeatMap 
                title={`${username} Contribution Heatmap`}
                subtitle="GitHub commits and repository updates combined"
                color="cyan"
              />
            </div>

          </div>

          {/* Strengths and Weaknesses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            
            {/* Strengths */}
            <section className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-lime space-y-4">
              <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-lime font-mono">
                <Star className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">STRENGTHS</h3>
              </div>
              <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                {mockReport.strengths.map((str, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent-lime font-mono">✔</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Weaknesses */}
            <section className="bg-dark-card border border-dark-border rounded-md p-5 border-l-4 border-l-accent-red space-y-4">
              <div className="flex items-center gap-2 border-b border-dark-border pb-3 text-accent-red font-mono">
                <GitFork className="w-4 h-4 rotate-180" />
                <h3 className="text-xs font-bold uppercase tracking-wider">DEFICITS</h3>
              </div>
              <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                {mockReport.weaknesses.map((wk, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-accent-red font-mono">🗙</span>
                    <span>{wk}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>

        </div>
      )}

    </div>
  );
};

export default GitHub;
