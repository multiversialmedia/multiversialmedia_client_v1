import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative bg-[#0A0A0A] min-h-screen selection:bg-[#C5A367] selection:text-black font-['Plus_Jakarta_Sans',sans-serif] overflow-x-hidden">

            {/* Grid Floor - Adjusted for Mobile */}
            <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
                <div className="absolute inset-0 flex justify-center [perspective:1000px] md:[perspective:1500px]">
                    <div className="w-[200%] md:w-[160%] h-full origin-bottom [transform:rotateX(60deg)_translateY(10%)] 
                        [background-image:linear-gradient(to_right,rgba(197,163,103,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(197,163,103,0.05)_1px,transparent_1px)] 
                        [background-size:40px_40px] md:background-size[55px_55px] 
                        [mask-image:linear-gradient(to_top,transparent_0%,black_100%)]">
                    </div>
                </div>
            </div>

            <section className="relative pt-32 md:pt-56 pb-24 z-10">
                <div className="container mx-auto px-6 text-center">
                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#C5A367]/20 bg-[#C5A367]/5 text-[#C5A367] text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] mb-8 md:mb-10">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-[#C5A367]"></span>
                        Multi-Platform Media Network
                    </div>

                    {/* Main Title - Responsive Text Sizes */}
                    <h1 className="text-4xl sm:text-5xl md:text-[84px] font-black text-white tracking-[-0.05em] leading-[1.1] md:leading-[0.85] mb-8">
                        ENGINEERING THE <br className="hidden md:block" />
                        <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-2 md:px-4">
                            ALPHA STREAM.
                        </span>
                    </h1>

                    {/* Subtext */}
                    <p className="max-w-2xl mx-auto text-gray-500 text-base md:text-xl font-medium leading-relaxed mb-12 tracking-tight">
                        We operate a portfolio of 20+ viral niches. Built for the high-frequency <span className="text-white font-bold">short-form economy.</span>
                    </p>

                    <div className="flex flex-col items-center">
                        {/* Buttons - Responsive Width */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-16 w-full max-w-sm sm:max-w-none">
                            <Link to='/portfolio' className="relative w-full sm:w-72 py-5 rounded-xl overflow-hidden cursor-pointer group transition-all text-center">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
                                <span className="relative z-10 text-white font-black text-[14px] md:text-[16px] uppercase tracking-widest group-hover:scale-105 transition-transform duration-300">
                                    View Portfolio
                                </span>
                            </Link>

                            <Link to='/engine' className="group relative w-full sm:w-72 py-5 rounded-xl border border-[#C5A367]/40 overflow-hidden transition-all duration-500 cursor-pointer text-center">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <span className="relative z-10 text-white font-black text-[14px] md:text-[16px] uppercase tracking-widest transition-colors duration-500">
                                    Our Strategy
                                </span>
                            </Link>
                        </div>

                        {/* Stats Grid - Fully Responsive */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 w-full max-w-5xl mx-auto border-t border-white/10 pt-12 gap-8 sm:gap-0">
                            <div className="flex flex-col items-center">
                                <p className="text-white text-5xl md:text-6xl font-black tracking-tighter">50M+</p>
                                <p className="text-[#8B0000] text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mt-3 md:mt-4">Monthly Reach</p>
                            </div>
                            <div className="flex flex-col items-center sm:border-x border-white/10 px-6">
                                <p className="text-white text-5xl md:text-6xl font-black tracking-tighter">20+</p>
                                <p className="text-[#C5A367] text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mt-3 md:mt-4">Viral Brands</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <p className="text-white text-5xl md:text-6xl font-black tracking-tighter">170K</p>
                                <p className="text-[#C5A367] text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mt-3 md:mt-4">Media Assets</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hero;