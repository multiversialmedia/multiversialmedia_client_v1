import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Portfolio', path: '/portfolio' },
        { name: 'Network', path: '/network' },
        { name: 'Engine', path: '/engine' },
    ];

    return (
        <>
            <style>
                {`
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: #0A0A0A; }
                ::-webkit-scrollbar-thumb { background: #2A2A2A; border-radius: 10px; }
                ::-webkit-scrollbar-thumb:hover { background: #C5A367; }
                * { scrollbar-width: thin; scrollbar-color: #2A2A2A #0A0A0A; }
                
                /* Disable scroll when menu is open */
                ${isOpen ? 'body { overflow: hidden; }' : ''}
                `}
            </style>

            <nav className="fixed top-0 w-full z-[100] bg-[#050505]/90 backdrop-blur-md py-3 font-['Plus_Jakarta_Sans',sans-serif] border-b border-white/5">
                <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
                    
                    {/* Brand Logo */}
                    <Link to='/' className="flex items-center cursor-pointer relative z-[110]">
                        <img className='w-10 md:w-12' src="/tablogo.png" alt="Logo" />
                        <div className="flex items-center gap-2 ml-2">
                            <span className="font-black text-lg md:text-xl uppercase tracking-[-0.05em] bg-gradient-to-r from-[#8B0000] via-[#C5A367] to-[#F1D39A] bg-clip-text text-transparent">
                                Multiversial
                            </span>
                            <span className="font-black text-lg md:text-xl uppercase tracking-[-0.05em] text-black [text-shadow:1px_1px_0_#C5A367,-1px_-1px_0_#C5A367,1px_-1px_0_#C5A367,-1px_1px_0_#C5A367]">
                                Media
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center gap-10 text-[13px] font-black uppercase tracking-[0.2em] text-gray-400">
                        {navLinks.map((link) => (
                            <Link key={link.name} to={link.path} className="hover:text-white transition-colors">
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA Button */}
                    <div className="hidden lg:block">
                        <Link to="/scale">
                            <button className="relative w-44 py-3 rounded-full overflow-hidden cursor-pointer group">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
                                <span className="relative z-10 text-white font-black text-[12px] uppercase tracking-[0.15em] group-hover:scale-105 transition-transform duration-300">
                                    Scale Now
                                </span>
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Toggle (Hamburger) */}
                    <button 
                        onClick={() => setIsOpen(!isOpen)}
                        className="lg:hidden relative z-[110] p-2 text-white"
                    >
                        <div className="w-6 flex flex-col gap-1.5">
                            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`h-0.5 w-full bg-white transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile/Tablet Sidebar Overlay */}
                <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)} />
                
                <aside className={`fixed top-0 right-0 h-screen w-[80%] max-w-[400px] bg-[#050505] border-l border-white/10 z-[105] transform transition-transform duration-500 ease-out p-10 flex flex-col lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="mt-24 space-y-8">
                        <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.5em] mb-10">Navigation System</p>
                        
                        <div className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <Link 
                                    key={link.name} 
                                    to={link.path} 
                                    onClick={() => setIsOpen(false)}
                                    className="text-white text-3xl font-black uppercase tracking-tight hover:text-[#C5A367] transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        <div className="pt-10 border-t border-white/5">
                            <Link to="/scale" onClick={() => setIsOpen(false)}>
                                <button className="relative w-full py-5 rounded-xl overflow-hidden cursor-pointer group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
                                    <span className="relative z-10 text-white font-black text-sm uppercase tracking-[0.2em]">
                                        Scale Now
                                    </span>
                                </button>
                            </Link>
                        </div>

                        <div className="mt-20 opacity-20">
                            <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em] leading-loose">
                                EST. 2026 — GLOBAL DISTRIBUTION NETWORK
                            </p>
                        </div>
                    </div>
                </aside>
            </nav>
        </>
    );
};

export default Navbar;