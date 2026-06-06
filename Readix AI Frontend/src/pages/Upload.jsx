import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, CheckCircle, Code2, Globe, ArrowRight } from 'lucide-react';
import Github from '../components/GithubIcon';

const Upload = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [gitUser, setGitUser] = useState('');
  const [lcUser, setLcUser] = useState('');
  const [portfolio, setPortfolio] = useState('');
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState([]);

  const analysisSteps = [
    { title: "Parsing Resume PDF", duration: 1500, logMsg: "READIX_FS_LOAD: Loaded resume.pdf (420 KB)... [OK]" },
    { title: "Extracting Core Skillsets", duration: 1500, logMsg: "SKILL_EXTRACTOR: Auto-classified 17 skills (Python, React, Docker)... [OK]" },
    { title: "Scoring ATS Compatibility", duration: 1500, logMsg: "ATS_SCORER: Formatting check passed. Match score calculated: 78/100... [OK]" },
    { title: "Generating Customized Roadmap", duration: 1500, logMsg: "ROADMAP_GEN: Compiled Month 1-6 targeted study track. Ready... [OK]" }
  ];

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const triggerAnalysis = () => {
    if (!file) return;
    setIsAnalyzing(true);
    setCurrentStep(0);
    setLogs([analysisSteps[0].logMsg]);
  };

  useEffect(() => {
    if (!isAnalyzing) return;

    if (currentStep < analysisSteps.length) {
      const step = analysisSteps[currentStep];
      const timer = setTimeout(() => {
        if (currentStep + 1 < analysisSteps.length) {
          setCurrentStep(currentStep + 1);
          setLogs(prev => [...prev, analysisSteps[currentStep + 1].logMsg]);
        } else {
          setCurrentStep(analysisSteps.length); // All done
          setLogs(prev => [...prev, "SYSTEM_READY: Indexing completed. Ready to redirect."]);
        }
      }, step.duration);
      return () => clearTimeout(timer);
    }
  }, [isAnalyzing, currentStep]);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      
      {!isAnalyzing ? (
        <div className="max-w-xl mx-auto bg-dark-card border border-dark-border rounded-md p-6 space-y-6">
          <div className="border-b border-dark-border pb-3 font-mono">
            <h2 className="text-sm uppercase tracking-widest text-white">PROFILE INGESTION</h2>
            <p className="text-xs text-dark-muted mt-1">Upload files and sync handles to start assessment</p>
          </div>

          {/* Drag and Drop Zone */}
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-md p-8 text-center flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
              file ? 'border-accent-lime bg-accent-lime/5' : 'border-dark-border hover:border-accent-cyan/50 hover:bg-slate-900/20'
            }`}
          >
            <input 
              type="file" 
              accept=".pdf" 
              onChange={handleFileChange}
              id="resume-file" 
              className="hidden" 
            />
            <label htmlFor="resume-file" className="cursor-pointer flex flex-col items-center">
              <UploadCloud className={`w-10 h-10 mb-3 ${file ? 'text-accent-lime' : 'text-slate-400'}`} />
              {file ? (
                <div className="space-y-1.5 font-mono">
                  <span className="text-accent-lime font-bold block text-sm">FILE STAGED</span>
                  <span className="text-slate-300 text-xs flex items-center gap-1.5 justify-center">
                    <FileText className="w-3.5 h-3.5" /> {file.name}
                  </span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <span className="text-slate-200 font-bold block text-sm">Drag and drop resume PDF</span>
                  <span className="text-slate-500 text-xs block">Max file size: 5MB</span>
                </div>
              )}
            </label>
          </div>

          {/* Handles Input Fields */}
          <div className="space-y-4 font-mono">
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Github className="w-3.5 h-3.5" /> GitHub Username (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. alexmercer"
                value={gitUser}
                onChange={e => setGitUser(e.target.value)}
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" /> LeetCode Username (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. alexm_leetcode"
                value={lcUser}
                onChange={e => setLcUser(e.target.value)}
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Portfolio URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://alexmercer.dev"
                value={portfolio}
                onChange={e => setPortfolio(e.target.value)}
                className="w-full bg-slate-950 border border-dark-border rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-accent-cyan transition-colors font-mono"
              />
            </div>
          </div>

          <button
            onClick={triggerAnalysis}
            disabled={!file}
            className={`w-full py-3 rounded font-mono font-bold text-xs tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
              file 
                ? 'bg-accent-cyan text-dark-bg hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)]' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
            }`}
          >
            <span>ANALYZE MY PROFILE</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="max-w-xl mx-auto bg-dark-card border border-dark-border rounded-md p-6 space-y-6 font-mono">
          <div className="border-b border-dark-border pb-3">
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan">ANALYZING CANDIDATE DATA</h2>
            <p className="text-xs text-dark-muted mt-1">AI Ingest, Classification, and Indexing engine running</p>
          </div>

          {/* Loading Checklist */}
          <div className="space-y-3.5">
            {analysisSteps.map((step, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs p-1">
                <div className="flex items-center gap-3">
                  <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                    currentStep > idx 
                      ? 'border-accent-lime text-accent-lime bg-accent-lime/10' 
                      : currentStep === idx 
                        ? 'border-accent-cyan text-accent-cyan animate-pulse' 
                        : 'border-dark-border text-dark-muted'
                  }`}>
                    {currentStep > idx && <CheckCircle className="w-2.5 h-2.5 fill-accent-lime text-dark-bg" />}
                  </div>
                  <span className={
                    currentStep > idx 
                      ? 'text-accent-lime line-through opacity-60' 
                      : currentStep === idx 
                        ? 'text-white font-bold' 
                        : 'text-dark-muted'
                  }>
                    {step.title}
                  </span>
                </div>
                {currentStep === idx && (
                  <span className="text-[10px] text-accent-cyan animate-pulse">RUNNING...</span>
                )}
                {currentStep > idx && (
                  <span className="text-[10px] text-accent-lime">COMPLETE</span>
                )}
              </div>
            ))}
          </div>

          {/* Real-time console logs */}
          <div className="bg-slate-950 border border-dark-border rounded p-4 h-40 overflow-y-auto font-mono text-[10px] space-y-1.5 text-slate-300">
            {logs.map((log, idx) => (
              <div key={idx} className="flex items-start gap-1">
                <span className="text-accent-cyan select-none">▶</span>
                <span className="font-mono">{log}</span>
              </div>
            ))}
            {currentStep < analysisSteps.length && (
              <div className="w-1.5 h-3.5 bg-accent-cyan animate-pulse inline-block" />
            )}
          </div>

          {currentStep >= analysisSteps.length && (
            <button
              onClick={() => navigate('/dashboard')}
              className="w-full bg-accent-lime hover:bg-lime-400 text-dark-bg font-bold py-3 rounded tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.5)] transition-all"
            >
              <span>ACCESS COMMAND COCKPIT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

    </div>
  );
};

export default Upload;
