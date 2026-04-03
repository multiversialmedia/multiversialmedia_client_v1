import React from 'react';

const NetworkDistribution = () => {
    const platforms = [
        { name: "YouTube", handle: "@AlphaNetwork", reach: "22M+", color: "hover:text-[#FF0000]" },
        { name: "TikTok", handle: "@AlphaStream", reach: "18M+", color: "hover:text-[#00F2EA]" },
        { name: "Instagram", handle: "@AlphaMedia", reach: "10M+", color: "hover:text-[#E1306C]" },
        { name: "Snapchat", handle: "@AlphaAssets", reach: "5M+", color: "hover:text-[#FFFC00]" }
    ];

    return (
        <section className="bg-[#050505] py-32 px-10 border-t border-white/5 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="mb-24 overflow-visible">
                    <p className="text-[#8B0000] text-[11px] font-black uppercase tracking-[0.6em] mb-8">Global footprint</p>
                    <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-[-0.05em] leading-[1.2] pt-4 overflow-visible">
                        NETWORK <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">SURFACE</span>
                    </h2>
                </div>

                {/* Platform Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {platforms.map((plat, index) => (
                        <div
                            key={index}
                            className="group border border-white/10 p-10 bg-[#0A0A0A] hover:border-[#C5A367]/50 transition-all duration-500 overflow-visible"
                        >
                            <div className="flex justify-between items-start mb-12">
                                <div className={`text-gray-500 font-black text-xl tracking-tighter uppercase transition-colors duration-300 ${plat.color}`}>
                                    {plat.name}
                                </div>
                                <div className="w-8 h-8 border border-white/10 flex items-center justify-center group-hover:border-[#C5A367]/50 transition-all">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-gray-600 group-hover:text-[#C5A367]">
                                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                                    </svg>
                                </div>
                            </div>

                            <div className="overflow-visible">
                                <p className="text-4xl font-black text-white tracking-[-0.05em] leading-[1.1] pt-2 overflow-visible">
                                    {plat.reach}
                                </p>
                                <p className="text-[#C5A367] text-[9px] font-black uppercase tracking-[0.4em] mt-3 opacity-60">
                                    Platform Reach
                                </p>
                            </div>

                            <div className="mt-8 pt-8 border-t border-white/5">
                                <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                                    {plat.handle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Total Reach Banner */}
                <div className="mt-20 py-10 border-y border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-xs">Aggregated Audience across all surface areas</p>
                    <div className="text-white font-black text-3xl md:text-5xl tracking-tighter uppercase">
                        50,000,000+ <span className="text-[#8B0000]">Active Users</span>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default NetworkDistribution;