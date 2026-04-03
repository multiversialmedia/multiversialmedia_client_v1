import React from 'react';

const NicheEcosystem = () => {
  const niches = [
    {
      title: "ELITE LUXURY",
      reach: "12M+",
      brands: "5+",
    },
    {
      title: "ADVANCED TECH",
      reach: "15M+",
      brands: "7+",
    },
    {
      title: "AI HORIZONS",
      reach: "10M+",
      brands: "4+",
    },
    {
      title: "ALPHA FINANCE",
      reach: "13M+",
      brands: "6+",
    },
  ];

  return (
    <section className="bg-[#0A0A0A] py-32 px-10 border-t border-white/5 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header - Fixed Clipping with pt-6 and leading-[1.2] */}
        <div className="text-center mb-24 pt-10 overflow-visible">
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-[-0.05em] mb-6 leading-[1.2] pt-6 overflow-visible">
            THE <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">ECOSYSTEM</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#8B0000] to-[#C5A367] mx-auto"></div>
        </div>

        {/* Brutalist Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-white/10 bg-[#050505] overflow-visible">
          {niches.map((niche, index) => (
            <div 
              key={index} 
              className={`p-14 flex flex-col transition-all duration-500 hover:bg-white/[0.02] overflow-visible ${
                index < niches.length - 1 ? 'border-b md:border-b-0 md:border-r border-white/10' : ''
              }`}
            >
              {/* Category Title - Fixed Clipping with pt-2 */}
              <h3 className="font-black text-2xl text-white uppercase tracking-[-0.05em] mb-16 pt-2 leading-[1.2] overflow-visible">
                {niche.title}
              </h3>

              {/* Data Blocks */}
              <div className="space-y-12 mt-auto overflow-visible">
                <div className="overflow-visible">
                  <p className="font-black text-6xl text-[#C5A367] tracking-[-0.05em] leading-[1.1] pt-2 overflow-visible">
                    {niche.reach}
                  </p>
                  <p className="text-[#C5A367] text-[10px] font-black uppercase tracking-[0.5em] mt-4 opacity-70">
                    Monthly Reach
                  </p>
                </div>
                
                <div className="overflow-visible">
                  <p className="font-black text-6xl text-[#8B0000] tracking-[-0.05em] leading-[1.1] pt-2 overflow-visible">
                    {niche.brands}
                  </p>
                  <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.5em] mt-4 opacity-70">
                    Global Brands
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default NicheEcosystem;