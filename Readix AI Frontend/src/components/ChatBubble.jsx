import React from 'react';
import { Bot, User } from 'lucide-react';

const ChatBubble = ({
  message,
  sender = 'assistant', // 'assistant' | 'user'
  timestamp = ''
}) => {
  const isAssistant = sender === 'assistant';

  return (
    <div className={`flex gap-3 max-w-[85%] ${isAssistant ? 'self-start' : 'self-end flex-row-reverse'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border ${
        isAssistant 
          ? 'bg-accent-cyan/10 border-accent-cyan/30 text-accent-cyan' 
          : 'bg-slate-800 border-slate-700 text-slate-300'
      }`}>
        {isAssistant ? (
          <Bot className="w-4 h-4" />
        ) : (
          <User className="w-4 h-4" />
        )}
      </div>

      <div className="flex flex-col gap-1">
        <div className={`rounded-md p-3.5 text-sm font-sans leading-relaxed border ${
          isAssistant 
            ? 'bg-dark-card border-dark-border text-slate-200 shadow-lg' 
            : 'bg-slate-900 border-slate-800 text-white shadow-lg'
        }`}>
          {isAssistant && (
            <div className="font-mono text-[9px] text-accent-cyan uppercase tracking-widest mb-1.5 font-bold">
              READIX ASSISTANT
            </div>
          )}
          <p className="whitespace-pre-wrap">{message}</p>
        </div>
        {timestamp && (
          <span className={`text-[9px] font-mono text-dark-muted ${isAssistant ? 'text-left' : 'text-right'}`}>
            {timestamp}
          </span>
        )}
      </div>
    </div>
  );
};

export default ChatBubble;
