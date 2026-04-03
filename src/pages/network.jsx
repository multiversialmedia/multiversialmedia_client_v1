import React from 'react';

const Network = () => {
  const niches = [
    { name: "Elite Luxury", reach: "12.4M", velocity: "+12%", status: "Live", icon: "💎" },
    { name: "Alpha Finance", reach: "15.9M", velocity: "+24%", status: "Live", icon: "📈" },
    { name: "Neuro Tech", reach: "8.2M", velocity: "+18%", status: "Live", icon: "🧠" },
    { name: "Zenith Auto", reach: "6.1M", velocity: "+08%", status: "Live", icon: "🏎️" },
    { name: "Cyber Defense", reach: "4.2M", velocity: "+15%", status: "Stable", icon: "🛡️" },
    { name: "Bio Horizons", reach: "3.8M", velocity: "+31%", status: "Scaling", icon: "🌿" },
    { name: "Vantage Real Estate", reach: "9.5M", velocity: "+05%", status: "Live", icon: "🏛️" },
    { name: "Quantum Computing", reach: "2.1M", velocity: "+42%", status: "Scaling", icon: "💻" },
  ];

  return (
    <div className="bg-[#0A0A0A] min-h-screen pt-40 pb-20 px-10 font-['Plus_Jakarta_Sans',sans-serif]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-32 overflow-visible">
          <p className="text-[#8B0000] text-[11px] font-black uppercase tracking-[0.6em] mb-8">Global Surface Area</p>
          <h1 className="text-6xl md:text-[100px] font-black text-white uppercase tracking-[-0.05em] leading-[1.1] pt-6 overflow-visible">
            THE <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">GRID</span>
          </h1>
          <p className="max-w-xl text-gray-500 text-sm font-bold uppercase tracking-widest mt-12 leading-loose opacity-60">
            A proprietary map of 20+ viral nodes. We don't just target audiences; we own the infrastructure they consume daily.
          </p>
        </div>

        {/* The Network Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10 overflow-hidden">
          {niches.map((niche, index) => (
            <div 
              key={index} 
              className="bg-[#050505] p-10 hover:bg-white/[0.02] transition-all duration-500 group relative"
            >
              {/* Status Indicator */}
              <div className="flex justify-between items-start mb-16">
                <span className="text-2xl grayscale group-hover:grayscale-0 transition-all duration-500">
                    {niche.icon}
                </span>
                <div className="flex items-center gap-2">
                    <span className={`h-1 w-1 rounded-full ${niche.status === 'Scaling' ? 'bg-[#C5A367]' : 'bg-[#8B0000]'} animate-pulse`}></span>
                    <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">{niche.status}</span>
                </div>
              </div>

              {/* Data Content */}
              <div className="overflow-visible">
                <h3 className="text-white text-xl font-black uppercase tracking-[-0.05em] mb-4 pt-2 overflow-visible group-hover:text-[#C5A367] transition-colors">
                  {niche.name}
                </h3>
                
                <div className="flex items-end gap-3">
                    <p className="text-3xl font-black text-white tracking-tighter italic">
                        {niche.reach}
                    </p>
                    <p className="text-[#C5A367] text-[10px] font-black mb-1.5 uppercase">
                        {niche.velocity}
                    </p>
                </div>
                <p className="text-gray-700 text-[9px] font-black uppercase tracking-[0.3em] mt-2">
                    Active Signal Reach
                </p>
              </div>

              {/* Subtle Corner Accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-4 right-4 w-4 h-[1px] bg-[#8B0000]"></div>
                <div className="absolute bottom-4 right-4 w-[1px] h-4 bg-[#8B0000]"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Stats Footer */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-16">
            <div>
                <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Uptime</p>
                <p className="text-white font-black text-4xl tracking-tighter uppercase">99.9% <span className="text-[#8B0000]">Active</span></p>
            </div>
            <div>
                <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Sync Frequency</p>
                <p className="text-white font-black text-4xl tracking-tighter uppercase">Real-Time</p>
            </div>
            <div>
                <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em] mb-4">Expansion Rate</p>
                <p className="text-white font-black text-4xl tracking-tighter uppercase">2.4 <span className="text-[#C5A367]">Monthly</span></p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Network;