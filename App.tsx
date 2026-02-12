
import React, { useState } from 'react';
import { ProblemSolver } from './components/ProblemSolver';
import { VisualEditor } from './components/VisualEditor';
import { ChatInterface } from './components/ChatInterface';
import { FrameworkLibrary } from './components/FrameworkLibrary';

type View = 'strategy' | 'visual' | 'chat';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('strategy');

  return (
    <div className="min-h-screen flex flex-col bg-black text-white selection:bg-indigo-500/30">
      {/* Header */}
      <header className="bg-black/90 backdrop-blur-xl border-b border-zinc-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <i className="fa-solid fa-briefcase text-white text-lg"></i>
            </div>
            <h1 className="font-bold text-xl tracking-tighter text-white hidden sm:block">
              CONSULTING<span className="text-indigo-500">.</span>101
            </h1>
          </div>
          
          <nav className="flex items-center gap-2 sm:gap-4 md:gap-6">
            <button 
              onClick={() => setActiveView('strategy')}
              className={`px-3 sm:px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${activeView === 'strategy' ? 'bg-white text-black' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}
            >
              <i className="fa-solid fa-chess-knight"></i>
              <span className="hidden md:inline">Strategy Center</span>
            </button>
            <button 
              onClick={() => setActiveView('visual')}
              className={`px-3 sm:px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${activeView === 'visual' ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}
            >
              <i className="fa-solid fa-wand-magic-sparkles"></i>
              <span className="hidden md:inline">Visual Lab</span>
            </button>
            <button 
              onClick={() => setActiveView('chat')}
              className={`px-3 sm:px-5 py-2.5 rounded-xl font-bold text-[10px] uppercase tracking-[0.15em] transition-all flex items-center gap-2 ${activeView === 'chat' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}
            >
              <i className="fa-solid fa-terminal"></i>
              <span className="hidden md:inline">Deep Chat</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {activeView === 'strategy' && (
            <div className="space-y-32">
              <ProblemSolver />
              <div className="border-t border-zinc-900 pt-32">
                <FrameworkLibrary />
              </div>
            </div>
          )}
          {activeView === 'visual' && <VisualEditor />}
          {activeView === 'chat' && <ChatInterface />}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-zinc-900 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-zinc-600 text-[10px] gap-6 font-black uppercase tracking-[0.2em]">
          <div className="flex items-center gap-4">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            <p>© 2024 CONSULTING 101 SYSTEM</p>
          </div>
          <div className="flex gap-10">
             <a href="#" className="hover:text-white transition-colors">Frameworks</a>
             <a href="#" className="hover:text-white transition-colors">Governance</a>
             <a href="#" className="hover:text-white transition-colors">Logic-Core</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
