
import React, { useState, useRef, useEffect } from 'react';
import { chatWithConsultant } from '../services/geminiService';
import { ChatMessage } from '../types';

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const responseText = await chatWithConsultant(messages, input);
      setMessages(prev => [...prev, { role: 'model', text: responseText || 'No response.' }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Architect offline. Check connectivity.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[700px] flex flex-col bg-zinc-950 rounded-3xl shadow-2xl border border-zinc-900 overflow-hidden">
      <div className="p-6 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center border border-zinc-800">
            <i className="fa-solid fa-microchip text-xl text-indigo-400"></i>
          </div>
          <div>
            <h3 className="font-bold text-white text-sm">STRATEGIC ARCHITECT</h3>
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">Logic Engine v3.0</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
                <span className="text-[9px] font-bold text-zinc-500 uppercase">System Status</span>
                <span className="text-[10px] font-bold text-emerald-500 uppercase">Operational</span>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-6 bg-zinc-950">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-700 text-center px-12">
            <i className="fa-solid fa-code-merge text-6xl mb-6 opacity-10"></i>
            <p className="font-bold text-zinc-500 uppercase tracking-[0.15em] text-xs">Awaiting query for deep reasoning...</p>
            <p className="text-[11px] mt-4 opacity-40 max-w-xs uppercase leading-loose">Specialized in system thinking, paradox resolution, and first principles analysis.</p>
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-5 rounded-2xl ${
              msg.role === 'user' 
                ? 'bg-white text-black rounded-tr-none' 
                : 'bg-zinc-900 text-zinc-100 border border-zinc-800 rounded-tl-none'
            }`}>
              <div className="text-sm leading-relaxed whitespace-pre-wrap tracking-tight">{msg.text}</div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-zinc-900 p-5 rounded-2xl border border-zinc-800 rounded-tl-none text-zinc-500">
               <div className="flex gap-2 items-center text-[10px] font-black uppercase tracking-widest">
                 <i className="fa-solid fa-circle-nodes fa-spin text-indigo-500"></i> Thinking...
               </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-zinc-900 border-t border-zinc-800 flex gap-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Enter problem parameters..."
          className="flex-grow p-5 rounded-2xl border border-zinc-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all text-white bg-black placeholder-zinc-700 font-medium"
        />
        <button
          onClick={handleSend}
          disabled={loading || !input.trim()}
          className="w-16 h-16 bg-white hover:bg-zinc-200 disabled:bg-zinc-800 text-black rounded-2xl flex items-center justify-center transition-all shadow-xl"
        >
          <i className="fa-solid fa-arrow-up text-xl"></i>
        </button>
      </div>
    </div>
  );
};
