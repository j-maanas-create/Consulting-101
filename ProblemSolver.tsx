
import React, { useState, useRef } from 'react';
import { analyzeProblem } from '../services/geminiService';
import { ProblemAssessment } from '../types';

interface UploadedFile {
  data: string;
  mimeType: string;
  name: string;
}

export const ProblemSolver: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [assessment, setAssessment] = useState<ProblemAssessment | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        let mime = file.type;
        if (!mime && file.name.endsWith('.docx')) mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        if (!mime && file.name.endsWith('.pages')) mime = 'application/x-iwork-pages-sffpages';
        
        setUploadedFiles(prev => [...prev, {
          data: reader.result as string,
          mimeType: mime || 'application/octet-stream',
          name: file.name
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSolve = async () => {
    if (!description.trim() && uploadedFiles.length === 0) return;
    setLoading(true);
    try {
      const result = await analyzeProblem(description, uploadedFiles);
      setAssessment(result);
    } catch (error) {
      console.error(error);
      alert('Failed to analyze problem. Note: Large files or unsupported formats may cause issues.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-10 px-4">
      <div className="bg-zinc-900 rounded-[2.5rem] p-8 md:p-16 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 relative z-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950 border border-zinc-800 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
              <i className="fa-solid fa-microscope text-indigo-500"></i>
              Diagnostic Chamber
            </div>
            <h2 className="text-5xl font-black text-white italic uppercase tracking-tighter leading-tight">
              Strategic <br/><span className="text-indigo-500">Problem Deconstruction</span>
            </h2>
          </div>
          <p className="text-zinc-500 text-sm max-w-sm font-medium leading-relaxed">
            Input your organizational or technical complexity. Our logic engine will cross-reference Tier-1 frameworks to isolate root causes.
          </p>
        </div>
        
        <div className="space-y-8 relative z-10">
          <div className="relative group">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the problem context, constraints, and desired outcomes..."
              className="w-full h-64 p-8 rounded-[2rem] border border-zinc-800 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all resize-none text-xl font-medium text-zinc-100 bg-zinc-950 placeholder-zinc-800 shadow-inner"
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.3em]">Evidence Repository (Optional)</label>
            <div className="flex flex-wrap gap-4">
              {uploadedFiles.map((file, idx) => (
                <div key={idx} className="relative w-28 h-28 group bg-zinc-950 rounded-2xl border border-zinc-800 flex flex-col items-center justify-center p-3 text-center overflow-hidden hover:border-zinc-600 transition-colors">
                  {file.mimeType.startsWith('image/') ? (
                    <img src={file.data} className="w-full h-full object-cover rounded-xl opacity-60" />
                  ) : (
                    <i className={`fa-solid ${file.name.endsWith('.pdf') ? 'fa-file-pdf text-red-400' : 'fa-file-lines text-indigo-400'} text-3xl mb-2`}></i>
                  )}
                  <span className="text-[10px] font-bold text-zinc-500 truncate w-full px-1">{file.name}</span>
                  <button 
                    onClick={() => removeFile(idx)}
                    className="absolute top-2 right-2 bg-zinc-800 text-zinc-400 w-6 h-6 rounded-full flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity border border-zinc-700 hover:text-white"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              ))}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-28 h-28 rounded-2xl border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center text-zinc-700 hover:text-indigo-400 hover:border-indigo-500/50 hover:bg-zinc-950 transition-all group"
              >
                <i className="fa-solid fa-paperclip mb-2 text-2xl group-hover:scale-110 transition-transform"></i>
                <span className="text-[10px] font-black uppercase tracking-widest">Attach</span>
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*,.pdf,.doc,.docx,.pages" 
                multiple 
                onChange={handleFileChange} 
              />
            </div>
            <p className="text-[10px] text-zinc-700 font-bold uppercase tracking-widest italic">Protocol support: Photos, PDF, Word, Pages.</p>
          </div>
        </div>

        <button
          onClick={handleSolve}
          disabled={loading || (!description.trim() && uploadedFiles.length === 0)}
          className="mt-12 w-full py-6 bg-white hover:bg-zinc-100 disabled:bg-zinc-800 disabled:text-zinc-700 text-black rounded-2xl font-black text-sm uppercase tracking-[0.3em] transition-all shadow-2xl flex justify-center items-center gap-4"
        >
          {loading ? (
            <><i className="fa-solid fa-atom fa-spin text-xl"></i> Calibrating Models...</>
          ) : (
            <>
              <i className="fa-solid fa-bolt-lightning"></i>
              Execute Strategy Audit
            </>
          )}
        </button>
      </div>

      {assessment && (
        <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 space-y-16 pb-12">
          <section className="bg-zinc-900/30 rounded-[3rem] p-12 border border-zinc-900 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-30"></div>
            <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4 italic uppercase tracking-tighter">
              <i className="fa-solid fa-chart-line text-indigo-500"></i>
              Diagnostic Output
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Domain', value: assessment.diagnostic.domain, icon: 'fa-layer-group' },
                { label: 'Scale', value: assessment.diagnostic.scale, icon: 'fa-expand' },
                { label: 'Constraints', value: assessment.diagnostic.constraintType, icon: 'fa-shield-halved' },
                { label: 'Resolution', value: assessment.diagnostic.clarity, icon: 'fa-sparkles' },
              ].map((item, idx) => (
                <div key={idx} className="bg-black/40 p-8 rounded-[2rem] border border-zinc-800/50 group hover:border-indigo-500/30 transition-all">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 flex items-center mb-4">
                    <i className={`fa-solid ${item.icon} mr-2 text-indigo-500`}></i> {item.label}
                  </span>
                  <div className="text-white font-black italic uppercase tracking-tight text-lg">{item.value}</div>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 gap-10">
            {assessment.frameworks.map((fw, idx) => (
              <div key={idx} className="bg-zinc-950 rounded-[3rem] p-12 border border-zinc-900 shadow-xl group hover:border-zinc-700 transition-all duration-500">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12 border-b border-zinc-900 pb-10">
                  <div className="space-y-1">
                    <h4 className="text-4xl font-black text-white italic uppercase tracking-tighter group-hover:text-indigo-400 transition-colors">{fw.name}</h4>
                    <p className="text-[10px] text-zinc-600 font-black uppercase tracking-[0.4em]">{fw.origin}</p>
                  </div>
                  <div className="px-6 py-2 bg-zinc-900 border border-zinc-800 rounded-2xl text-[10px] font-black text-zinc-500 uppercase tracking-widest">
                    Recommended Model 0{idx + 1}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                  <div className="space-y-6">
                    <h5 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Theoretical Integration</h5>
                    <p className="text-zinc-400 leading-relaxed text-lg font-medium italic">"{fw.whyItFits}"</p>
                  </div>
                  <div className="space-y-8">
                    <h5 className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">Execution Protocol</h5>
                    <ul className="space-y-6">
                      {fw.applicationSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-6 group/step">
                          <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-xs font-black text-indigo-400 group-hover/step:bg-indigo-600 group-hover/step:text-white transition-all">
                            0{sIdx + 1}
                          </span>
                          <span className="text-zinc-300 text-base font-medium leading-relaxed pt-1">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
