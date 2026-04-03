import React from 'react';

const Engine = () => {
  const phases = [
    {
      id: "PHASE_01",
      title: "Data Mining & Signal Detection",
      tag: "INPUT",
      description: "Our proprietary scrapers monitor high-velocity content nodes. We identify 'Alpha Signals'—hooks trending in closed loops before they hit the mainstream feed.",
      details: ["Trend Arbitrage", "Pattern Recognition", "Velocity Mapping"]
    },
    {
      id: "PHASE_02",
      title: "Asset Engineering",
      tag: "PROCESS",
      description: "Raw data is converted into high-retention assets. We optimize for the first 3 seconds of 'The Hook' and the final 2 seconds of 'The Loop'.",
      details: ["Retention-First Editing", "Trigger Mapping", "Platform Formatting"]
    },
    {
      id: "PHASE_03",
      title: "Grid Distribution",
      tag: "OUTPUT",
      description: "Assets are deployed across our multi-platform surface area to trigger algorithmic favor and snowball distribution.",
      details: ["Sync Deployment", "Engagement Multipliers", "Loop Optimization"]
    }
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-40 pb-20 px-10 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-6xl mx-auto"> {/* Reduced max-width for a tighter feel */}
        
        {/* Page Header - Added pt-12 and reduced text size */}
        <div className="mb-24 overflow-visible border-b border-white/5 pb-16 pt-12">
          <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.6em] mb-6 text-center">Proprietary Framework</p>
          <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-[-0.05em] leading-[1.15] pt-10 overflow-visible text-center">
            THE <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">STRATEGY</span>
          </h1>
          <div className="mt-8 flex justify-center">
            <div className="inline-block px-4 py-1.5 border border-[#C5A367]/20 text-[#C5A367] text-[9px] font-black uppercase tracking-[0.4em]">
                System Architecture v2.06
            </div>
          </div>
        </div>

        {/* Vertical Process Flow */}
        <div className="relative space-y-24">
          <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white/5 hidden md:block"></div>

          {phases.map((phase, index) => (
            <div key={index} className="relative flex flex-col items-center overflow-visible">
              
              <div className="z-10 mb-8 bg-[#0A0A0A] px-3 py-1.5 border border-white/10 text-gray-600 font-mono text-[9px] font-black tracking-widest">
                {phase.id}
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-start w-full ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Text Side */}
                <div className={`${index % 2 !== 0 ? 'md:order-2 md:text-left' : 'md:text-right'} overflow-visible pt-4`}>
                  <div className="inline-block px-3 py-1 border border-[#8B0000]/40 bg-[#8B0000]/5 text-[#8B0000] text-[8px] font-black uppercase tracking-[0.4em] mb-4">
                    {phase.tag}
                  </div>
                  <h3 className="text-white text-3xl font-black uppercase tracking-[-0.05em] mb-6 leading-[1.2] pt-2 overflow-visible">
                    {phase.title}
                  </h3>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-loose max-w-md ml-auto mr-0 md:mr-auto md:ml-0 opacity-60">
                    {phase.description}
                  </p>
                </div>

                {/* Technical Details Side */}
                <div className={`border border-white/5 bg-[#050505] p-8 flex flex-col gap-4 ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                   {phase.details.map((detail, dIndex) => (
                     <div key={dIndex} className="flex items-center gap-4 group">
                        <span className="text-[#C5A367] font-black text-[10px]">0{dIndex + 1}</span>
                        <span className="text-white font-black text-[10px] uppercase tracking-[0.15em] group-hover:text-[#C5A367] transition-colors">
                            {detail}
                        </span>
                        <div className="flex-grow h-[px] bg-white/5"></div>
                     </div>
                   ))}
                   <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center opacity-30">
                      <span className="text-[8px] font-black text-gray-600 uppercase tracking-widest">Status</span>
                      <span className="text-[#C5A367] font-black text-[9px]">OPTIMIZED</span>
                   </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Technical Footer - Smaller Padding */}
        <div className="mt-32 p-12 border border-white/5 bg-[#050505] text-center">
            <h4 className="text-white font-black text-xl uppercase tracking-tighter mb-6">Deployment Ready?</h4>
            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-10 leading-relaxed max-w-lg mx-auto opacity-50">
                Audit required for niche velocity verification.
            </p>
            <a href="/scale" className="inline-block px-10 py-4 bg-white text-black font-black uppercase tracking-widest text-[11px] hover:bg-[#8B0000] hover:text-white transition-all duration-500">
                Begin Verification
            </a>
        </div>

      </div>
    </div>
  );
};

export default Engine;