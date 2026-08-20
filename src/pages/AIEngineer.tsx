import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, HelpCircle, ArrowRight, Clipboard, Terminal, Clock, DollarSign } from 'lucide-react';
import { getAgentResponse, ChatMessage } from '../utils/aiEngine';

interface AIEngineerProps {
  darkMode: boolean;
}

export default function AIEngineer({ darkMode }: AIEngineerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: 'Hello, I am **FactoryGPT**, your autonomous Edge AI Factory Engineer. I have direct local access to your IIoT MQTT broker, YOLOv11 camera logs, and LSTM prognostic timelines. How can I assist you with maintenance, analytics, or energy optimizations today?'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    'Why is Machine 5 unhealthy?',
    'Which machine should be serviced first?',
    'Predict tomorrow\'s failures.',
    'Generate maintenance schedule.',
    'How can energy be reduced?',
    'How can production efficiency improve?'
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    // Add user message
    const userMsg: ChatMessage = {
      sender: 'user',
      timestamp,
      text: textToSend
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsThinking(true);

    // AI response simulation delay
    setTimeout(() => {
      const response = getAgentResponse(textToSend);
      setIsThinking(false);
      setMessages(prev => [...prev, response]);
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-10.5rem)] min-h-[460px]">
      
      {/* LEFT PANEL: QUICK PROMPTS */}
      <div className={`p-4 rounded-xl border flex flex-col justify-between ${
        darkMode ? 'bg-slate-900/40 border-slate-850' : 'bg-white border-slate-200'
      }`}>
        <div>
          <h3 className="font-bold text-xs uppercase tracking-wider text-blue-400 border-b pb-2 mb-3 flex items-center gap-1.5">
            <HelpCircle size={14} /> Quick Inquiries
          </h3>
          <p className={`text-[10px] mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Click any query below to run local Edge AI diagnostics and prognostic calculations.
          </p>

          <div className="space-y-2">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p)}
                className={`w-full text-left p-2.5 rounded-lg text-xs transition border flex items-center justify-between group ${
                  darkMode 
                    ? 'bg-slate-950/60 border-slate-850 hover:bg-slate-800/80 hover:border-slate-700 text-slate-300 hover:text-white' 
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700 hover:text-slate-900'
                }`}
              >
                <span className="truncate">{p}</span>
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition flex-shrink-0 ml-1 text-blue-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Local Node details */}
        <div className={`p-3 rounded-lg border text-[10px] font-mono leading-normal mt-4 ${
          darkMode ? 'bg-slate-950 border-slate-850 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-650'
        }`}>
          <div className="flex items-center gap-1.5 text-blue-400 font-bold mb-1 uppercase tracking-wider text-[9px]">
            <Terminal size={11} /> Edge RAG Status
          </div>
          <div>Llama-3-8B-Instruct-Q4</div>
          <div>Knowledge base: 2,410 PDF docs</div>
          <div>Latency: ~125 ms/token</div>
          <div className="text-emerald-400 font-bold">Local Host: ONLINE</div>
        </div>
      </div>

      {/* RIGHT PANEL: CHAT INTERFACE */}
      <div className={`lg:col-span-3 rounded-xl border flex flex-col overflow-hidden ${
        darkMode ? 'bg-slate-900/20 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        
        {/* Chat Header */}
        <div className={`px-5 py-3 border-b flex items-center justify-between ${
          darkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Sparkles size={16} />
            </div>
            <div>
              <h3 className="font-bold text-sm">FactoryGPT AI Assistant</h3>
              <p className={`text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Local LLM Inference Engine &bull; Active in offline mode
              </p>
            </div>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
          {messages.map((msg, index) => {
            const isAI = msg.sender === 'assistant';
            return (
              <div key={index} className={`flex gap-3 max-w-3xl ${isAI ? '' : 'ml-auto flex-row-reverse'}`}>
                
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isAI 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' 
                    : 'bg-indigo-600 text-white'
                }`}>
                  {isAI ? <Bot size={16} /> : <User size={16} />}
                </div>

                {/* Bubble */}
                <div className="space-y-3">
                  <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                    isAI 
                      ? darkMode 
                        ? 'bg-slate-900/80 border-slate-800 text-slate-200' 
                        : 'bg-slate-50 border-slate-200 text-slate-850'
                      : 'bg-indigo-600 text-white border-transparent'
                  }`}>
                    {/* Render basic bold formatting */}
                    {msg.text.split('\n\n').map((paragraph, pIdx) => {
                      // simple helper to turn **bold** to actual elements
                      const parts = paragraph.split('**');
                      return (
                        <p key={pIdx} className={pIdx > 0 ? 'mt-2' : ''}>
                          {parts.map((part, ptIdx) => {
                            if (ptIdx % 2 === 1) {
                              return <strong key={ptIdx} className={isAI ? 'text-blue-400 font-bold' : 'font-extrabold'}>{part}</strong>;
                            }
                            return part;
                          })}
                        </p>
                      );
                    })}
                  </div>

                  {/* Render Structured Diagnostic Cards if returned */}
                  {isAI && msg.structuredDetails && (
                    <div className={`p-4 rounded-xl border space-y-3 ${
                      darkMode ? 'bg-slate-950/60 border-slate-850' : 'bg-slate-50/50 border-slate-250'
                    }`}>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-1">
                        <Clipboard size={12} /> Diagnoses breakdown payload
                      </div>
                      
                      {msg.structuredDetails.rootCause && (
                        <div className="text-xs">
                          <span className="text-[10px] text-slate-500 block font-bold font-mono">ROOT CAUSE ANALYSIS (RCA):</span>
                          <p className="text-slate-350">{msg.structuredDetails.rootCause}</p>
                        </div>
                      )}

                      {msg.structuredDetails.recommendations && (
                        <div className="text-xs space-y-1">
                          <span className="text-[10px] text-slate-500 block font-bold font-mono">REPAIR PROTOCOLS CHECKLIST:</span>
                          <ul className="list-disc pl-4 space-y-0.5 text-slate-350">
                            {msg.structuredDetails.recommendations.map((rec, rIdx) => (
                              <li key={rIdx}>{rec}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-900/60">
                        {msg.structuredDetails.downtimeEst && (
                          <div className="flex items-center gap-2 text-xs font-mono">
                            <Clock size={14} className="text-amber-400" />
                            <div>
                              <span className="text-[9px] text-slate-500 block leading-none">Downtime Est:</span>
                              <span className="font-bold text-slate-350">{msg.structuredDetails.downtimeEst}</span>
                            </div>
                          </div>
                        )}
                        {msg.structuredDetails.costEst && (
                          <div className="flex items-center gap-2 text-xs font-mono">
                            <DollarSign size={14} className="text-emerald-400" />
                            <div>
                              <span className="text-[9px] text-slate-500 block leading-none">Budget Est:</span>
                              <span className="font-bold text-slate-350">{msg.structuredDetails.costEst}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Timestamp */}
                  <span className={`text-[9px] font-mono block ${isAI ? 'text-left' : 'text-right'} ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {msg.timestamp}
                  </span>
                </div>

              </div>
            );
          })}

          {/* Thinking indicator */}
          {isThinking && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20 flex items-center justify-center flex-shrink-0 animate-pulse">
                <Bot size={16} />
              </div>
              <div className={`p-4 rounded-xl border text-xs ${
                darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  <span className="ml-2 font-mono text-[10px] text-slate-500 uppercase tracking-widest">Consulting Edge RAG logs...</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={chatEndRef} />
        </div>

        {/* Input box */}
        <div className={`p-4 border-t ${
          darkMode ? 'bg-slate-900/60 border-slate-850' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="Ask FactoryGPT about machine diagnostics, energy efficiency, OEE metrics..."
              className={`flex-1 px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                darkMode ? 'bg-slate-950 border-slate-850 text-slate-100 placeholder-slate-500' : 'bg-white border-slate-350 text-slate-850 placeholder-slate-400'
              }`}
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              disabled={isThinking || !inputText.trim()}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-xl transition flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send size={16} />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
