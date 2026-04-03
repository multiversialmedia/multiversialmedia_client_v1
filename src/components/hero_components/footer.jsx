import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#050505] pt-20 pb-12 px-10 border-t border-white/10 font-['Plus_Jakarta_Sans',sans-serif] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* FOOTER NAV & INFO */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 pt-10 overflow-visible text-center md:text-left">
          
          {/* Brand Info */}
          <div className="md:col-span-2 overflow-visible">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-8 overflow-visible">
                <span className="font-black text-2xl uppercase tracking-[-0.05em] bg-gradient-to-r from-[#8B0000] via-[#C5A367] to-[#F1D39A] bg-clip-text text-transparent pt-2 overflow-visible">
                    Multiversial
                </span>
                <span className="font-black text-2xl uppercase tracking-[-0.05em] text-black [text-shadow:1px_1px_0_#C5A367,-1px_-1px_0_#C5A367,1px_-1px_0_#C5A367,-1px_1px_0_#C5A367] pt-2 overflow-visible">
                    Media
                </span>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] leading-loose max-w-sm mx-auto md:mx-0">
                Engineering the high-frequency short-form economy through proprietary AI and viral distribution networks.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-4">
            <p className="text-white font-black text-xs uppercase tracking-[0.3em] mb-4">Navigation</p>
            {[
              { name: 'Network', path: '/network' },
              { name: 'Engine', path: '/engine' },
              { name: 'Portfolio', path: '/portfolio' },
              { name: 'Verification', path: '/scale' }
            ].map((link) => (
              <Link key={link.name} to={link.path} className="text-gray-600 font-bold uppercase text-[10px] tracking-widest hover:text-[#C5A367] transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

          {/* Social / Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-white font-black text-xs uppercase tracking-[0.3em] mb-4">Connect</p>
            {['X.com', 'LinkedIn', 'Instagram', 'Email'].map((link) => (
              <a key={link} href="#" className="text-gray-600 font-bold uppercase text-[10px] tracking-widest hover:text-[#8B0000] transition-colors">
                {link}
              </a>
            ))}
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 text-center">
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">
            © 2026 Multiversial Media Group. All Rights Reserved.
          </p>
          <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">
            EST. 2026 — GLOBAL DISTRIBUTION
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;