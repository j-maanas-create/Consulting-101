
import React, { useState, useRef } from 'react';
import { editImage } from '../services/geminiService';

interface Capability {
  icon: string;
  title: string;
  desc: string;
  prompt: string;
}

const CAPABILITIES: Capability[] = [
  { 
    icon: 'fa-diagram-project', 
    title: 'Flow Synthesis', 
    desc: 'Convert rough whiteboard sketches into formal logic diagrams.',
    prompt: 'Transform this rough whiteboard sketch or hand-drawn process into a professional, clean flowchart with distinct nodes and logical connectors.'
  },
  { 
    icon: 'fa-magnifying-glass-chart', 
    title: 'Anomaly Spotting', 
    desc: 'Identify and highlight bottlenecks or risks in diagrams.',
    prompt: 'Critically analyze this chart or diagram. Highlight potential bottlenecks, logical inconsistencies, or operational risks using red annotations and markers.'
  },
  { 
    icon: 'fa-object-group', 
    title: 'Schematic Refinement', 
    desc: 'Clean up conceptual layouts into professional assets.',
    prompt: 'Refine this conceptual layout into a high-fidelity architectural blueprint with precise lines, clean geometry, and professional labeling.'
  },
  { 
    icon: 'fa-brain', 
    title: 'Mental Mapping', 
    desc: 'Generate visual metaphors for complex dynamics.',
    prompt: 'Convert the abstract concepts or stakeholder information in this image into a visual mind map representing relationships, hierarchy, and power dynamics.'
  },
];

const PROMPTING_REQUIREMENTS = [
  { label: 'Action Verb', detail: 'Start with: Refine, Convert, Annotate, or Deconstruct.' },
  { label: 'Source Context', detail: 'Identify the input (e.g., "this whiteboard sketch").' },
  { label: 'Target Schema', detail: 'Define output (e.g., "clean system diagram").' },
  { label: 'Style Logic', detail: 'Set aesthetics (e.g., "minimalist", "high-contrast").' }
];

export const VisualEditor: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [activeCapability, setActiveCapability] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const promptInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const selectCapability = (idx: number) => {
    setActiveCapability(idx);
    setPrompt(CAPABILITIES[idx].prompt);
    promptInputRef.current?.focus();
  };

  const handleEdit = async () => {
    if (!image || !prompt.trim()) return;
    setLoading(true);
    try {
      const base64Data = image.split(',')[1];
      const edited = await editImage(base64Data, prompt);
      if (edited) setResult(edited);
    } catch (error) {
      console.error(error);
      alert('Failed to process visualization.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-20">
      {/* Informational Header */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
            <i className="fa-solid fa-atom animate-pulse"></i>
            Neural-Graphic Synthesis
          </div>
          <h2 className="text-6xl font-black tracking-tighter uppercase italic leading-[0.9]">
            Visual <br/><span className="text-indigo-500">Modeling Lab</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed font-medium">
            Transform abstract problem sets into high-fidelity visual logic. Select a protocol below or use the manual prompt field to calibrate the synthesis engine.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITIES.map((cap, i) => (
              <button
                key={i}
                onClick={() => selectCapability(i)}
                className={`text-left border p-5 rounded-2xl transition-all duration-300 group ${
                  activeCapability === i 
                    ? 'bg-indigo-600/10 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.15)]' 
                    : 'bg-zinc-950 border-zinc-900 hover:border-zinc-700'
                }`}
              >
                <i className={`fa-solid ${cap.icon} ${activeCapability === i ? 'text-white' : 'text-indigo-500'} mb-3 block group-hover:scale-110 transition-transform`}></i>
                <h4 className="text-xs font-black uppercase tracking-widest text-white mb-1">{cap.title}</h4>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">{cap.desc}</p>
                {activeCapability === i && (
                  <div className="mt-2 text-[9px] font-black text-indigo-400 uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse"></span>
                    Protocol Selected
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-[60px]"></div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-500 mb-6 flex items-center gap-2">
              <i className="fa-solid fa-scroll text-indigo-500"></i>
              Prompting Protocol
            </h3>
            <div className="space-y-4">
              {PROMPTING_REQUIREMENTS.map((req, i) => (
                <div key={i} className="flex gap-4 items-start border-b border-zinc-800 pb-4 last:border-0">
                  <span className="text-indigo-500 font-black text-[10px] mt-1">0{i+1}</span>
                  <div>
                    <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-1">{req.label}</h5>
                    <p className="text-[10px] text-zinc-500 font-medium">{req.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-indigo-500/5 border border-indigo-500/10 p-6 rounded-3xl flex gap-4 items-center">
             <i className="fa-solid fa-circle-info text-indigo-500 text-xl"></i>
             <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest leading-relaxed">
               For best results, upload images with clear contrast. The architect best interprets diagrams, whiteboards, and structural schematics.
             </p>
          </div>
        </div>
      </section>

      {/* Lab Interface */}
      <div className="bg-zinc-900 rounded-[3rem] shadow-2xl border border-zinc-800 overflow-hidden">
        <div className="p-8 bg-black/50 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center border border-zinc-700 shadow-lg">
              <i className="fa-solid fa-flask-vial text-indigo-400"></i>
            </div>
            <div>
              <h3 className="text-lg font-black text-white uppercase tracking-tight italic">Synthesis Terminal</h3>
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">Operational Status: {loading ? 'Synthesizing...' : 'Ready'}</p>
            </div>
          </div>
          <div className="flex gap-2">
             <div className="px-4 py-1.5 bg-zinc-950 border border-zinc-800 rounded-lg text-[9px] font-black text-emerald-500 tracking-widest">GEMINI_2.5_ACTIVE</div>
          </div>
        </div>

        <div className="p-10 md:p-16 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-6">
              <div className="flex justify-between items-end px-2">
                <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Input Substrate</label>
                <span className="text-[9px] font-bold text-zinc-800 uppercase">Awaiting .JPG / .PNG</span>
              </div>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-square bg-zinc-950 rounded-[2.5rem] border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500/50 hover:bg-zinc-900 transition-all overflow-hidden relative group"
              >
                {image ? (
                  <>
                    <img src={image} className="w-full h-full object-contain p-8 opacity-90 transition-transform duration-700 group-hover:scale-105" alt="Original" />
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2">
                      <i className="fa-solid fa-repeat text-xl"></i>
                      <span className="text-[10px] font-black uppercase tracking-widest">Replace Substrate</span>
                    </div>
                  </>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-zinc-900 flex items-center justify-center mx-auto border border-zinc-800 group-hover:scale-110 transition-transform">
                       <i className="fa-solid fa-cloud-arrow-up text-2xl text-zinc-700 group-hover:text-indigo-400"></i>
                    </div>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest block">Upload Visual Context</span>
                  </div>
                )}
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange} 
              />
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-end px-2">
                <label className="block text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em]">Architectural Output</label>
                <span className={`text-[9px] font-bold uppercase transition-colors ${loading ? 'text-indigo-500' : 'text-zinc-800'}`}>
                  {loading ? 'Processing Logic...' : 'Static'}
                </span>
              </div>
              <div className="aspect-square bg-zinc-950 rounded-[2.5rem] border border-zinc-800 flex flex-col items-center justify-center overflow-hidden relative shadow-inner">
                {result ? (
                  <img src={result} className="w-full h-full object-contain p-8 animate-in zoom-in-95 duration-500" alt="Result" />
                ) : (
                  <div className="text-center p-8 text-zinc-800">
                    {loading ? (
                      <div className="flex flex-col items-center gap-6">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full border-4 border-indigo-500/10 border-t-indigo-500 animate-spin"></div>
                          <i className="fa-solid fa-atom text-indigo-500 absolute inset-0 flex items-center justify-center"></i>
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500/60">Synthesizing Architecture...</p>
                      </div>
                    ) : (
                      <>
                        <i className="fa-solid fa-shield-halved text-6xl mb-6 opacity-10"></i>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-30 italic max-w-xs mx-auto leading-loose">
                          Transformation sequence not initiated. <br/> Awaiting input parameters.
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8 bg-black/40 p-10 rounded-[2rem] border border-zinc-800/50 backdrop-blur-xl">
            <div className="flex items-center gap-4 mb-2">
              <i className="fa-solid fa-code text-indigo-500"></i>
              <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-[0.3em]">Transformation Prompt</label>
              {activeCapability !== null && (
                <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-widest ml-auto">
                  Preset: {CAPABILITIES[activeCapability].title}
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <input
                type="text"
                ref={promptInputRef}
                value={prompt}
                onChange={(e) => {
                  setPrompt(e.target.value);
                  setActiveCapability(null); // Reset active preset if user starts typing manually
                }}
                placeholder="e.g. 'Redesign as a clean system diagram', 'Circle the critical failures'..."
                className="flex-grow p-6 rounded-2xl border border-zinc-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all text-white bg-zinc-950/50 placeholder-zinc-800 font-bold"
              />
              <button
                onClick={handleEdit}
                disabled={loading || !image || !prompt.trim()}
                className="px-12 h-20 bg-white hover:bg-zinc-200 disabled:bg-zinc-900 disabled:text-zinc-700 text-black rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-2xl flex items-center justify-center gap-3 whitespace-nowrap"
              >
                {loading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="fa-solid fa-bolt-lightning"></i>}
                Synthesize
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
