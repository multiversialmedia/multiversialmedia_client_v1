import React, { useState } from 'react';

const Scale = () => {
    const [formData, setFormData] = useState({
        company: '',
        email: '',
        reach: '',
        platforms: [],
        objective: '',
        frequency: '',
    });
    const [status, setStatus] = useState('IDLE');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleCheckboxChange = (platform) => {
        const updatedPlatforms = formData.platforms.includes(platform)
            ? formData.platforms.filter(p => p !== platform)
            : [...formData.platforms, platform];
        setFormData({ ...formData, platforms: updatedPlatforms });
    };

    const handleVerification = async (e) => {
        e.preventDefault();
        setStatus('SUBMITTING');

        // Change line 30 to this:
        const response = await fetch(`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...formData,
                platforms: formData.platforms.join(', '),
                protocol: "NETWORK_PARTNERSHIP_AUDIT"
            }),
        });

        if (response.ok) setStatus('SUCCESS');
        else {
            setStatus('IDLE');
            alert("Submission failed. Please try again.");
        }
    };

    return (
        <div className="bg-[#0A0A0A] min-h-screen pt-40 pb-20 px-10 font-['Plus_Jakarta_Sans',sans-serif]">
            <div className="max-w-5xl mx-auto">

                {/* Header */}
                <div className="mb-20 border-b border-white/5 pb-12 pt-10">
                    <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.6em] mb-6">Partnership Protocol</p>
                    <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-[-0.05em] leading-[1.15] pt-10 overflow-visible">
                        SCALE <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">VERIFICATION</span>
                    </h1>
                </div>

                {status === 'SUCCESS' ? (
                    <div className="py-24 border border-[#C5A367]/30 bg-[#C5A367]/5 text-center px-10">
                        <h2 className="text-[#C5A367] font-black text-3xl uppercase tracking-tighter mb-4">Request Received</h2>
                        <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em]">Our team is reviewing your data.</p>
                    </div>
                ) : (
                    <form onSubmit={handleVerification} className="space-y-16">

                        {/* IDENTITY SECTION */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">ENTITY NAME</label>
                                <input name="company" required placeholder="COMPANY / BRAND NAME" onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bold text-sm uppercase outline-none focus:border-[#C5A367] transition-all" />
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">BUSINESS EMAIL</label>
                                <input name="email" type="email" required placeholder="EMAIL@COMPANY.COM" onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bold text-sm uppercase outline-none focus:border-[#C5A367] transition-all" />
                            </div>
                        </div>

                        {/* PLATFORMS */}
                        <div className="space-y-6">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">PLATFORM USE</label>
                            <div className="flex flex-wrap gap-4">
                                {['YouTube', 'Instagram', 'Facebook', 'X / Twitter', 'SNAPCHAT', 'pinterest'].map((plat) => (
                                    <button type="button" key={plat} onClick={() => handleCheckboxChange(plat)}
                                        className={`px-6 py-3 border text-[10px] font-black uppercase tracking-widest transition-all ${formData.platforms.includes(plat) ? 'bg-[#C5A367] text-black border-[#C5A367]' : 'bg-transparent text-gray-600 border-white/10 hover:border-white/30'
                                            }`}>
                                        {plat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* BROAD DROPDOWNS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-4">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">MONTHLY VIEWS (REACH)</label>
                                <select
                                    name="reach"
                                    required
                                    onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bold text-sm uppercase outline-none focus:border-[#C5A367] appearance-none cursor-pointer"
                                >
                                    <option className="bg-[#0A0A0A]" value="">SELECT YOUR RANGE</option>
                                    <option className="bg-[#0A0A0A]" value="starter">Starter (0 - 10k)</option>
                                    <option className="bg-[#0A0A0A]" value="emerging">Emerging (10k - 100k)</option>
                                    <option className="bg-[#0A0A0A]" value="growing">Growing (100k - 500k)</option>
                                    <option className="bg-[#0A0A0A]" value="established">Established (500k - 1M)</option>
                                    <option className="bg-[#0A0A0A]" value="high_volume">High Volume (1M - 10M)</option>
                                    <option className="bg-[#0A0A0A]" value="elite">Elite (10M+)</option>
                                </select>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">POSTING FREQUENCY (WEEKLY)</label>
                                <select name="frequency" required onChange={handleInputChange}
                                    className="w-full bg-transparent border-b border-white/10 py-4 text-white font-bold text-sm uppercase outline-none focus:border-[#C5A367] appearance-none cursor-pointer">
                                    <option className="bg-[#0A0A0A]" value="">HOW OFTEN DO YOU POST?</option>
                                    <option className="bg-[#0A0A0A]" value="low">1 - 2 videos per week</option>
                                    <option className="bg-[#0A0A0A]" value="medium">3 - 5 videos per week</option>
                                    <option className="bg-[#0A0A0A]" value="high">Daily content (7 videos per week)</option>
                                    <option className="bg-[#0A0A0A]" value="aggressive">Multiple times daily (14+ videos per week)</option>
                                </select>
                            </div>
                        </div>

                        {/* OBJECTIVE */}
                        <div className="space-y-4 pt-4">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-white/40">WHAT IS YOUR PRIMARY GOAL?</label>
                            <textarea name="objective" rows="3" onChange={handleInputChange}
                                placeholder="DESCRIBE WHAT YOU WANT TO ACHIEVE (E.G. INCREASE FOLLOWERS, SALES, OR BRAND AUTHORITY)"
                                className="w-full bg-[#050505] border border-white/10 p-6 text-white font-bold text-[11px] uppercase tracking-widest outline-none focus:border-[#C5A367] resize-none" />
                        </div>

                        {/* Submit */}
                        <div className="pt-12">
                            <button type="submit" disabled={status === 'SUBMITTING'}
                                className="w-full md:w-96 py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-[#8B0000] hover:text-white transition-all disabled:opacity-50">
                                {status === 'SUBMITTING' ? 'SENDING...' : 'Submit for Verification'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Scale;