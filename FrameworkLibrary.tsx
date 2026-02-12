
import React, { useState } from 'react';

interface FrameworkItem {
  name: string;
  description: string;
  useCase: string;
}

interface Category {
  id: string;
  title: string;
  icon: string;
  color: string;
  borderColor: string;
  bgColor: string;
  accentColor: string;
  frameworks: FrameworkItem[];
}

const CATEGORIES: Category[] = [
  {
    id: 'strategy',
    title: 'Strategy & Vision',
    icon: 'fa-chess',
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500/20',
    bgColor: 'bg-indigo-500/5',
    accentColor: 'bg-indigo-500',
    frameworks: [
      { name: 'SWOT Matrix', description: 'A foundational model for evaluating Strengths, Weaknesses, Opportunities, and Threats.', useCase: 'Assessing competitive landscape and internal readiness.' },
      { name: 'PESTLE Analysis', description: 'Comprehensive audit of Political, Economic, Social, Technological, Legal, and Environmental external shifts.', useCase: 'Macro-environmental horizon scanning.' },
      { name: "Five Forces Model", description: 'Porter’s classic framework for industrial structural analysis and profitability potential.', useCase: 'Industry entry/exit strategy.' },
      { name: 'Blue Ocean Canvas', description: 'The pursuit of differentiation and low cost to open up new market space and create new demand.', useCase: 'Innovation and disruptive product design.' }
    ]
  },
  {
    id: 'marketing',
    title: 'Marketing',
    icon: 'fa-bullhorn',
    color: 'text-purple-400',
    borderColor: 'border-purple-500/20',
    bgColor: 'bg-purple-500/5',
    accentColor: 'bg-purple-500',
    frameworks: [
      { name: 'STP Framework', description: 'Segmentation, Targeting, and Positioning: The core process of modern strategic marketing.', useCase: 'Developing market-focused value propositions.' },
      { name: '4Ps (Marketing Mix)', description: 'Product, Price, Place, and Promotion: The essential variables for tactical marketing planning.', useCase: 'Tactical implementation and go-to-market plans.' },
      { name: 'Customer Journey Map', description: 'A visual representation of every experience your customers have with your brand across all touchpoints.', useCase: 'Optimizing user experience and retention.' },
      { name: 'AIDA Model', description: 'Attention, Interest, Desire, and Action: A model describing the cognitive stages a consumer goes through.', useCase: 'Advertising copy and sales funnel optimization.' }
    ]
  },
  {
    id: 'growth',
    title: 'Growth and Expansion',
    icon: 'fa-arrow-up-right-dots',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/20',
    bgColor: 'bg-emerald-500/5',
    accentColor: 'bg-emerald-500',
    frameworks: [
      { name: 'Ansoff Matrix', description: 'A strategic tool used to devise strategies for future business growth based on products and markets.', useCase: 'Market penetration or diversification strategy.' },
      { name: 'Product-Led Growth (PLG)', description: 'A business methodology in which user acquisition, expansion, conversion, and retention are driven primarily by the product.', useCase: 'Scaling SaaS and digital platforms.' },
      { name: 'Viral Loop / K-Factor', description: 'The mathematical representation of how many new users each existing user brings in.', useCase: 'Exponential user acquisition modeling.' },
      { name: 'Rule of 40', description: 'A principle that states a software company\'s combined growth rate and profit margin should exceed 40%.', useCase: 'Balancing aggressive expansion with sustainability.' }
    ]
  },
  {
    id: 'policy',
    title: 'Governance & Policy',
    icon: 'fa-building-columns',
    color: 'text-teal-400',
    borderColor: 'border-teal-500/20',
    bgColor: 'bg-teal-500/5',
    accentColor: 'bg-teal-500',
    frameworks: [
      { name: 'Theory of Change', description: 'A specific type of methodology for planning, participation, and evaluation used to promote social change.', useCase: 'Designing long-term impact initiatives.' },
      { name: 'The Eightfold Path', description: 'Eugene Bardach’s rigorous systematic approach to public policy analysis and problem definition.', useCase: 'Complex regulatory and social engineering.' },
      { name: 'Nudge Theory', description: 'Using positive reinforcement and indirect suggestions as ways to influence the behavior and decision making.', useCase: 'Citizen engagement and behavioral policy.' },
      { name: 'Stakeholder Mapping', description: 'Identifying and prioritizing individuals or groups impacted by or impacting a project.', useCase: 'Political maneuvering and consensus building.' }
    ]
  },
  {
    id: 'ops',
    title: 'Operational Excellence',
    icon: 'fa-gears',
    color: 'text-rose-400',
    borderColor: 'border-rose-500/20',
    bgColor: 'bg-rose-500/5',
    accentColor: 'bg-rose-500',
    frameworks: [
      { name: 'Six Sigma (DMAIC)', description: 'Define, Measure, Analyze, Improve, and Control: A data-driven improvement cycle for optimizing processes.', useCase: 'Eliminating defects and variability.' },
      { name: 'The Toyota Way', description: 'A set of management principles based on the concepts of "Jidoka" and "Just-in-Time".', useCase: 'Creating hyper-efficient supply chains.' },
      { name: 'Theory of Constraints', description: 'Identifying the most important limiting factor (i.e., constraint) that stands in the way of achieving a goal.', useCase: 'Breaking systemic bottlenecks.' },
      { name: 'Value Stream Mapping', description: 'A lean-management method for analyzing the current state and designing a future state for flow.', useCase: 'Inventory and lead-time reduction.' }
    ]
  },
  {
    id: 'finance',
    title: 'Financial Logic',
    icon: 'fa-coins',
    color: 'text-amber-400',
    borderColor: 'border-amber-500/20',
    bgColor: 'bg-amber-500/5',
    accentColor: 'bg-amber-500',
    frameworks: [
      { name: 'DCF (Valuation)', description: 'Discounted Cash Flow method used to estimate the value of an investment based on its expected future cash flows.', useCase: 'Equity valuation and capital budgeting.' },
      { name: 'Modern Portfolio Theory', description: 'Framework for assembling a portfolio of assets such that the expected return is maximized for a given level of risk.', useCase: 'Asset allocation and diversification.' },
      { name: 'NPV / IRR Analysis', description: 'Capital budgeting tools to determine the profitability of potential investments or projects.', useCase: 'Corporate investment decision making.' },
      { name: 'DuPont Breakdown', description: 'Decomposing Return on Equity (ROE) to analyze the underlying drivers of financial performance.', useCase: 'Financial health diagnostics.' }
    ]
  }
];

export const FrameworkLibrary: React.FC = () => {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-24 px-4 pb-20">
      <div className="max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">
          <i className="fa-solid fa-vault text-indigo-500"></i>
          Strategic Repository
        </div>
        <h2 className="text-6xl font-black tracking-tighter uppercase italic leading-[0.9]">
          The Library of <br/><span className="text-indigo-500">Systemic Reason</span>
        </h2>
        <p className="text-zinc-400 text-lg leading-relaxed font-medium">
          A curated collection of global problem-solving protocols. Select a sector below to reveal specialized frameworks.
        </p>
      </div>

      <div className="space-y-6">
        {CATEGORIES.map((cat) => {
          const isExpanded = expandedCategories.has(cat.id);
          return (
            <section key={cat.id} className="border border-zinc-900 rounded-[2.5rem] bg-zinc-950/50 overflow-hidden transition-all duration-300">
              <button 
                onClick={() => toggleCategory(cat.id)}
                className="w-full text-left p-8 md:p-10 flex items-center justify-between group hover:bg-zinc-900/40 transition-colors"
              >
                <div className="flex items-center gap-6">
                  <div className={`w-14 h-14 rounded-2xl ${cat.bgColor} border ${cat.borderColor} flex items-center justify-center text-2xl transition-transform group-hover:scale-110`}>
                    <i className={`fa-solid ${cat.icon} ${cat.color}`}></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-white italic">{cat.title}</h3>
                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mt-1">
                      {cat.frameworks.length} Specialized Protocols
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden md:block text-[9px] font-black text-zinc-700 uppercase tracking-widest mr-4">Sector ID: {cat.id.toUpperCase()}</span>
                  <div className={`w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 transition-all duration-500 ${isExpanded ? 'rotate-180 bg-zinc-800 text-white' : ''}`}>
                    <i className="fa-solid fa-chevron-down text-xs"></i>
                  </div>
                </div>
              </button>

              <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
                <div className="p-8 md:p-10 pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    {cat.frameworks.map((fw, idx) => (
                      <div 
                        key={idx} 
                        className="group relative bg-black border border-zinc-900 rounded-[2rem] p-8 hover:border-zinc-700 transition-all duration-500 overflow-hidden"
                      >
                        <div className={`absolute top-0 right-0 w-24 h-24 ${cat.bgColor} blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                        
                        <div className="relative z-10 space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xl font-black text-white group-hover:text-white transition-colors uppercase tracking-tight italic">
                              {fw.name}
                            </h4>
                            <span className="text-[9px] font-black text-zinc-800 uppercase bg-zinc-900/50 px-2 py-0.5 rounded-lg">
                              {cat.id.substring(0, 3).toUpperCase()}-0{idx + 1}
                            </span>
                          </div>
                          
                          <p className="text-zinc-400 text-sm leading-relaxed font-medium">
                            {fw.description}
                          </p>

                          <div className="pt-4 border-t border-zinc-900 space-y-1">
                            <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">Primary Logic</span>
                            <p className={`text-[11px] font-bold ${cat.color} leading-snug`}>
                              {fw.useCase}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
