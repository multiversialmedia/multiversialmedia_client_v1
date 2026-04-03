import React from 'react';

const TheEngine = () => {
  const steps = [
    {
      id: "01",
      title: "Trend Identification",
      label: "DATA MINING",
      description: "Our proprietary AI monitors high-velocity signals across 20+ global niches to identify viral hooks before they peak."
    },
    {
      id: "02",
      title: "Asset Engineering",
      label: "PRODUCTION",
      description: "We deploy high-frequency editing frameworks designed for maximum retention and cross-platform algorithmic favor."
    },
    {
      id: "03",
      title: "Network Scaling",
      label: "DISTRIBUTION",
      description: "Immediate deployment across our multi-platform grid, pushing content to 50M+ viewers with zero friction."
    }
  ];

  return (
    <section className="bg-[#0A0A0A] py-40 px-10 border-t border-white/5 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header - Maximum Padding and Line-Height */}
        <div className="mb-32 flex flex-col md:flex-row md:items-end justify-between gap-12 pt-20">
          <div className="max-w-3xl overflow-visible">
            <p className="text-[#8B0000] text-[11px] font-black uppercase tracking-[0.6em] mb-8">How we operate</p>
            
            {/* leading-[1.2] and pt-6 specifically for the "E" and "G" visibility */}
            <h2 className="text-6xl md:text-[92px] font-black text-white uppercase tracking-[-0.05em] leading-[1.2] pt-6 overflow-visible">
              THE <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">ENGINE</span>
            </h2>
          </div>
          
          <div className="text-gray-500 text-sm font-bold uppercase tracking-widest max-w-xs border-l-2 border-[#C5A367]/40 pl-8 leading-relaxed mb-6 opacity-60">
            A three-step technical framework designed for the short-form economy.
          </div>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 md:gap-16 relative">
          {steps.map((step, index) => (
            <div key={index} className="group relative pt-20 pb-10">
              {/* Number Background - Moved lower (top-10) to avoid title collision */}
              <div className="text-[150px] font-black text-white/[0.02] absolute top-10 -left-4 leading-none pointer-events-none select-none z-0">
                {step.id}
              </div>
              
              <div className="relative z-10 overflow-visible">
                {/* Data Label */}
                <div className="inline-block px-5 py-2 border border-[#C5A367]/30 bg-[#C5A367]/5 text-[#C5A367] text-[10px] font-black uppercase tracking-[0.4em] mb-12">
                  {step.label}
                </div>
                
                {/* Step Title - Fixed Clipping with pt-4 */}
                <h3 className="text-white text-3xl font-black uppercase tracking-[-0.05em] mb-8 leading-[1.3] pt-4 overflow-visible">
                  {step.title}
                </h3>
                
                <p className="text-gray-500 text-sm leading-relaxed font-bold uppercase tracking-wider opacity-60 max-w-[90%]">
                  {step.description}
                </p>
              </div>

              {/* Connector Line */}
              {index < 2 && (
                <div className="hidden lg:block absolute top-1/2 -right-8 w-16 h-[1px] bg-white/5"></div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TheEngine;