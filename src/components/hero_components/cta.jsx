import React from 'react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="bg-[#050505] py-40 px-10 font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <div className="max-w-7xl mx-auto relative text-center overflow-visible">
        
        {/* Background Text Texture */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.02] uppercase tracking-tighter leading-none pointer-events-none select-none z-0">
          DOMINATE
        </div>

        <div className="relative z-10 overflow-visible">
          <p className="text-[#8B0000] text-[12px] font-black uppercase tracking-[0.6em] mb-10">Limited Partnership Slots</p>
          <h2 className="text-5xl md:text-[100px] font-black text-white uppercase tracking-[-0.05em] leading-[1.1] mb-16 pt-4 overflow-visible">
            READY TO <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">SCALE?</span>
          </h2>
          
          <Link to="/scale" className="inline-block group relative px-16 py-6 rounded-full overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(139,0,0,0.2)]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
            <span className="relative z-10 text-white font-black text-lg uppercase tracking-[0.2em]">
              Initialize Growth
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;