import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Bot, RefreshCw } from 'lucide-react';
import ChatBubble from '../components/ChatBubble';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      sender: "assistant",
      message: "SYSTEM INITIALIZED. I am the Readix Assistant career engine. Staged credentials analyzed. I can help map skill gaps, recommend DSA exercises, review ATS checks, or forecast company readiness metrics.\n\nType your query or choose a direct diagnostic prompt below to begin.",
      timestamp: "10:19:15"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    "Am I ready for internships?",
    "What should I learn after SQL?",
    "Which project should I build?"
  ];

  // Scroll to bottom on updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getSystemResponse = (userMsg) => {
    const text = userMsg.toLowerCase();
    
    if (text.includes("internship") || text.includes("ready")) {
      return "ANALYSIS: INTERNSHIP COMPATIBILITY\n-----------------------------\n- Overall Readiness Score is 76% (Target threshold: 80%)\n- ATS Scorecard matches entry benchmarks: 78/100\n- DSA Readiness: 72% (LeetCode Medium counts need improvement)\n\nRECOMMENDATION: Select 'Company Targets' to check Deloitte or Accenture. You are qualified for their target pipelines. Run 'Custom Roadmap' Month 3 cloud components to unlock dream tiers.";
    }
    
    if (text.includes("sql") || text.includes("learn")) {
      return "ANALYSIS: SQL PATH ALIGNMENT\n---------------------------\n- Database indexed skills: SQL, PostgreSQL, indexing\n- Gaps identified: Redis caching, MongoDB, database replication\n\nRECOMMENDATION: Study Redis caching next. This is a critical requirement for 85% of target Backend Developer openings. Staging the Redis badge will improve your match score by +6.2%.";
    }

    if (text.includes("project") || text.includes("build")) {
      return "ANALYSIS: PORTFOLIO EXPANSION\n---------------------------\n- Current Projects focus: Basic full stack API servers\n- Missing Infrastructure patterns: Cloud VPS deployments, telemetry logging, CI/CD Actions\n\nRECOMMENDATION: Build a 'Containerized Microservice API'. Containerize a Node server with Docker, deploy it on AWS EC2 behind an Nginx proxy, and automate updates with GitHub Actions. Staging this will clear your target cloud gap.";
    }

    return "QUERY LOGGED. I have indexed your inquiry regarding career planning. Please verify your target role (currently: Backend Developer) or visit the 'Gap Analyzer' to inspect required skill tokens.";
  };

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;
    
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const userMsgObj = {
      sender: "user",
      message: textToSend.trim(),
      timestamp: now
    };

    setMessages(prev => [...prev, userMsgObj]);
    setInputValue('');
    setIsTyping(true);

    // Simulate chatbot typing latency
    setTimeout(() => {
      const assistantReply = getSystemResponse(textToSend);
      const assistantMsgObj = {
        sender: "assistant",
        message: assistantReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      setMessages(prev => [...prev, assistantMsgObj]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-64px)] bg-dark-bg font-mono select-none">
      
      {/* Chat header */}
      <div className="bg-dark-card border-b border-dark-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-accent-cyan" />
          <div>
            <span className="text-xs font-bold text-white uppercase tracking-wider block leading-none">Readix Assistant</span>
            <span className="text-[9px] text-accent-lime leading-none mt-1 inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-pulse" />
              ONLINE / AGENT_ACTIVE
            </span>
          </div>
        </div>

        <button 
          onClick={() => setMessages([{
            sender: "assistant",
            message: "SYSTEM REBOOTED. Terminal session cleared. Inquire details on skills alignment.",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
          }])}
          className="text-slate-400 hover:text-white p-1 hover:bg-slate-800 rounded cursor-pointer"
          title="Reset chat logs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col">
        {messages.map((msg, idx) => (
          <ChatBubble
            key={idx}
            sender={msg.sender}
            message={msg.message}
            timestamp={msg.timestamp}
          />
        ))}

        {isTyping && (
          <div className="flex gap-2 items-center text-dark-muted text-[10px] self-start ml-2 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce" />
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce [animation-delay:0.2s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-bounce [animation-delay:0.4s]" />
            <span className="ml-1 uppercase tracking-widest text-[9px]">Analyzing query...</span>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested prompts strip */}
      <div className="px-6 py-2 bg-slate-950/40 border-t border-dark-border flex gap-2 overflow-x-auto select-none">
        {suggestedPrompts.map((p, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(p)}
            className="flex-shrink-0 bg-dark-card border border-dark-border hover:border-accent-cyan text-slate-300 hover:text-white px-3 py-1.5 rounded text-[10px] cursor-pointer transition-colors"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div className="p-4 bg-dark-card border-t border-dark-border">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }}
          className="flex gap-3 bg-slate-950 border border-dark-border rounded px-4 py-2.5 items-center"
        >
          <Terminal className="w-4 h-4 text-dark-muted" />
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Input career query (e.g. SQL roadmap)..."
            className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className={`p-1.5 rounded cursor-pointer ${
              inputValue.trim() 
                ? 'text-accent-cyan bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/30' 
                : 'text-dark-muted bg-transparent border border-transparent cursor-not-allowed'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};

export default Chatbot;
