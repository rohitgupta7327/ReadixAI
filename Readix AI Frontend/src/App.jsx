import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';

// Page imports
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import ATSScore from './pages/ATSScore';
import Skills from './pages/Skills';
import Careers from './pages/Careers';
import SkillGap from './pages/SkillGap';
import Companies from './pages/Companies';
import GitHub from './pages/GitHub';
import LeetCode from './pages/LeetCode';
import Roadmap from './pages/Roadmap';
import Prediction from './pages/Prediction';
import JobMarket from './pages/JobMarket';
import Chatbot from './pages/Chatbot';
import Progress from './pages/Progress';
import Interview from './pages/Interview';

const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isLanding = location.pathname === '/';

  if (isLanding) {
    return (
      <div className="min-h-screen bg-dark-bg text-slate-100 flex flex-col font-sans">
        {/* Simple top navbar for landing page */}
        <header className="h-16 px-6 border-b border-dark-border bg-dark-card/50 flex items-center justify-between select-none">
          <div className="font-mono text-lg font-bold tracking-wider flex items-center">
            <span className="text-white">Readix</span>
            <span className="text-accent-cyan ml-1 text-glow-cyan">AI</span>
          </div>
          <span className="font-mono text-[10px] text-dark-muted uppercase tracking-widest hidden md:block">
            Your AI Career Command Center
          </span>
          <button 
            onClick={() => navigate('/dashboard')}
            className="border border-accent-cyan/40 bg-accent-cyan/10 hover:bg-accent-cyan/20 text-accent-cyan text-xs font-mono px-4 py-1.5 rounded cursor-pointer transition-colors"
          >
            ENTER COCKPIT
          </button>
        </header>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-dark-bg text-slate-100 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto bg-dark-bg">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/ats-score" element={<ATSScore />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/skill-gap" element={<SkillGap />} />
            <Route path="/companies" element={<Companies />} />
            <Route path="/github" element={<GitHub />} />
            <Route path="/leetcode" element={<LeetCode />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/prediction" element={<Prediction />} />
            <Route path="/job-market" element={<JobMarket />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/interview" element={<Interview />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
