import React from 'react';

const Navbar = () => {
    return (
        <>
            {/* Global Custom Scrollbar */}
            <style>
                {`
                ::-webkit-scrollbar {
                    width: 6px;
                }
                ::-webkit-scrollbar-track {
                    background: #0A0A0A;
                }
                ::-webkit-scrollbar-thumb {
                    background: #2A2A2A;
                    border-radius: 10px;
                }
                ::-webkit-scrollbar-thumb:hover {
                    background: #C5A367;
                }
                * {
                    scrollbar-width: thin;
                    scrollbar-color: #2A2A2A #0A0A0A;
                }
                `}
            </style>

            <nav className="fixed top-0 w-full z-50 bg-[#050505] py-3 font-['Plus_Jakarta_Sans',sans-serif]">
                <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
                    <a href='/' className="flex items-center cursor-pointer">
                        <img className='w-12' src="/tablogo.png" alt="Logo" />
                        <div className="flex items-center gap-2 ml-2">
                            <span className="font-black text-xl uppercase tracking-[-0.05em] 
                                bg-gradient-to-r from-[#8B0000] via-[#C5A367] to-[#F1D39A] bg-clip-text text-transparent">
                                Multiversial
                            </span>
                            <span className="font-black text-xl uppercase tracking-[-0.05em] text-black
                                [text-shadow:1px_1px_0_#C5A367,-1px_-1px_0_#C5A367,1px_-1px_0_#C5A367,-1px_1px_0_#C5A367]">
                                Media
                            </span>
                        </div>
                    </a>

                    <div className="hidden lg:flex items-center gap-14 text-[15px] font-extrabold uppercase tracking-[0.25em] text-gray-400">
                        <a href="/" className="hover:text-white transition-all">Home</a>
                        <a href="/portfolio" className="hover:text-white transition-all">Portfolio</a>
                        <a href="/network" className="hover:text-white transition-all">Network</a>
                        <a href="/engine" className="hover:text-white transition-all">Engine</a>
                    </div>
                    <a href="/scale">
                    <button className="relative w-48 py-3 rounded-full overflow-hidden cursor-pointer group">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
                        <span className="relative z-10 text-white font-black text-[14px] uppercase tracking-[0.15em] group-hover:scale-105 transition-transform duration-300">
                            Scale Now
                        </span>
                    </button>
                    </a>
                </div>
            </nav>
        </>
    );
};

export default Navbar;