import React from 'react';

const Hero = () => {
    return (
        <div className="relative bg-[#0A0A0A] min-h-screen selection:bg-[#C5A367] selection:text-black font-['Plus_Jakarta_Sans',sans-serif] overflow-x-hidden">

            {/* Grid Floor */}
            <div className="absolute inset-0 pointer-events-none z-[1] overflow-hidden">
                <div className="absolute inset-0 flex justify-center [perspective:1500px]">
                    <div className="w-[160%] h-full origin-bottom [transform:rotateX(62deg)_translateY(15%)] 
                        [background-image:linear-gradient(to_right,rgba(197,163,103,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(197,163,103,0.06)_1px,transparent_1px)] 
                        [background-size:55px_55px] 
                        [mask-image:linear-gradient(to_top,transparent_0%,black_100%)]">
                    </div>
                </div>
            </div>

            <section className="relative pt-56 pb-24 z-10">
                <div className="container mx-auto px-6 text-center">
                    <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#C5A367]/20 bg-[#C5A367]/5 text-[#C5A367] text-[10px] font-black uppercase tracking-[0.4em] mb-10">
                        <span className="flex h-1.5 w-1.5 rounded-full bg-[#C5A367]"></span>
                        Multi-Platform Media Network
                    </div>

                    <h1 className="text-5xl md:text-[84px] font-black text-white tracking-[-0.05em] leading-[0.85] mb-8">
                        ENGINEERING THE <br />
                        <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">
                            ALPHA STREAM.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-gray-500 text-lg md:text-xl font-medium leading-relaxed mb-12 tracking-tight">
                        We operate a portfolio of 20+ viral niches. Built for the high-frequency <span className="text-white font-bold">short-form economy.</span>
                    </p>

                    <div className="flex flex-col items-center">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
                            <button className="relative w-72 py-5 rounded-xl overflow-hidden cursor-pointer group transition-all">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367]"></div>
                                <a href='/portfolio' className="relative z-10 text-white font-black text-[16px] uppercase tracking-widest group-hover:scale-105 transition-transform duration-300">
                                    View Portfolio
                                </a>
                            </button>

                            <button className="group relative w-72 py-5 rounded-xl border border-[#C5A367]/40 overflow-hidden transition-all duration-500 cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] to-[#C5A367] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <span className="relative z-10 text-white font-black text-[16px] uppercase tracking-widest transition-colors duration-500">
                                    Our Strategy
                                </span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 w-full max-w-5xl mx-auto border-t border-white/10 pt-12">
                            <div className="flex flex-col items-center">
                                <p className="text-white text-6xl font-black tracking-tighter">50M+</p>
                                <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.6em] mt-4">Monthly Reach</p>
                            </div>
                            <div className="flex flex-col items-center mt-12 md:mt-0 md:border-x border-white/10 px-6">
                                <p className="text-white text-6xl font-black tracking-tighter">20+</p>
                                <p className="text-[#C5A367] text-[10px] font-black uppercase tracking-[0.6em] mt-4">Viral Brands</p>
                            </div>
                            <div className="flex flex-col items-center mt-12 md:mt-0">
                                <p className="text-white text-6xl font-black tracking-tighter">170K</p>
                                <p className="text-[#C5A367] text-[10px] font-black uppercase tracking-[0.6em] mt-4">Media Assets</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Hero;