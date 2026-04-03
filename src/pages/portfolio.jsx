import React, { useState } from 'react';

const Portfolio = () => {
  // Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');

  const [state, setState] = useState({
    submitting: false,
    succeeded: false,
    errors: []
  });

  const projects = [
    { id: "01", name: "VANTAGE LUXE", niche: "High-End Lifestyle", metrics: "12.4M Views/Mo", platforms: ["YT", "IG", "TT"], status: "Scaling" },
    { id: "02", name: "NEURO TECH", niche: "AI & Innovation", metrics: "8.2M Views/Mo", platforms: ["YT", "X"], status: "Optimizing" },
    { id: "03", name: "ALPHA CAPITAL", niche: "Finance & Markets", metrics: "15.9M Views/Mo", platforms: ["TT", "IG", "SC"], status: "Dominating" },
    { id: "04", name: "ZENITH MOTION", niche: "Automotive Art", metrics: "6.1M Views/Mo", platforms: ["YT", "TT"], status: "Active" }
  ];

  const handleAuditRequest = async (e) => {
    e.preventDefault();
    setState({ ...state, submitting: true });

    // Replace 'your-form-id' with your actual Formspree ID
    const response = await fetch(`https://formspree.io/f/${import.meta.env.VITE_FORMSPREE}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, company, message }),
    });

    if (response.ok) {
      setState({ submitting: false, succeeded: true, errors: [] });
      setTimeout(() => {
        setIsModalOpen(false);
        setState({ ...state, succeeded: false });
        setEmail('');
        setCompany('');
        setMessage('');
      }, 3000);
    } else {
      setState({ ...state, submitting: false, errors: ["Submission failed."] });
    }
  };

  return (
    <>
      <div className="bg-[#0A0A0A] min-h-screen pt-40 pb-20 px-10 font-['Plus_Jakarta_Sans',sans-serif] relative">
        <div className="max-w-7xl mx-auto">
          
          {/* Page Header */}
          <div className="mb-32 overflow-visible">
            <p className="text-[#8B0000] text-[11px] font-black uppercase tracking-[0.6em] mb-8">Asset Inventory</p>
            <h1 className="text-6xl md:text-[100px] font-black text-white uppercase tracking-[-0.05em] leading-[1.1] pt-6 overflow-visible">
              SELECTED <span className="bg-gradient-to-r from-[#F1D39A] via-[#C5A367] to-[#8B0000] bg-clip-text text-transparent italic px-4">BRANDS</span>
            </h1>
          </div>

          {/* Portfolio Table/List */}
          <div className="border-t border-white/10">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="group border-b border-white/10 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-white/[0.02] transition-all px-4 overflow-visible"
              >
                <div className="flex items-center gap-12 md:w-1/3">
                  <span className="text-gray-700 font-black text-xl">{project.id}</span>
                  <div className="overflow-visible">
                    <h3 className="text-white text-3xl font-black uppercase tracking-[-0.05em] leading-none pt-2 overflow-visible group-hover:text-[#C5A367] transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.3em] mt-4">
                      {project.niche}
                    </p>
                  </div>
                </div>

                <div className="md:w-1/4">
                  <p className="text-white font-black text-2xl tracking-tighter italic">
                    {project.metrics}
                  </p>
                  <p className="text-gray-600 text-[9px] font-black uppercase tracking-widest mt-2">
                    Monthly Velocity
                  </p>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-12 md:w-1/3">
                  <div className="flex gap-3">
                    {project.platforms.map(p => (
                      <span key={p} className="text-[10px] font-black text-gray-500 border border-white/10 px-2 py-1">
                        {p}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C5A367] animate-pulse"></span>
                      <span className="text-white font-black text-[10px] uppercase tracking-widest">
                          {project.status}
                      </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Stat Summary */}
          <div className="mt-32 p-12 bg-[#050505] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-md">
                  <h4 className="text-white font-black text-xl uppercase tracking-tight mb-4">Network Capability</h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-loose">
                      Every asset is engineered for maximum retention across our multi-platform grid. We don't just post; we dominate niches.
                  </p>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full md:w-auto px-12 py-5 bg-white text-black font-black uppercase tracking-widest text-sm hover:bg-[#C5A367] transition-colors"
              >
                  View Full Audit
              </button>
          </div>
        </div>
      </div>

      {/* --- GATED AUDIT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-md font-['Plus_Jakarta_Sans',sans-serif]">
          <div className="absolute inset-0" onClick={() => !state.submitting && setIsModalOpen(false)}></div>
          
          <div className="relative z-10 bg-[#050505] p-10 md:p-16 border border-[#C5A367]/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar">
            
            {/* Close Button */}
            {!state.succeeded && (
              <button 
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-6 right-6 text-gray-600 hover:text-white transition-colors"
              >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
              </button>
            )}

            {state.succeeded ? (
              <div className="py-20 text-center animate-in fade-in zoom-in duration-500">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-[#C5A367] mb-8">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C5A367" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <h2 className="text-white font-black text-3xl uppercase tracking-tighter mb-4">Credentials Verified</h2>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.5em]">Dossier Dispatched to Inbox</p>
              </div>
            ) : (
              <>
                <div className="mb-12">
                    <p className="text-[#8B0000] text-[10px] font-black uppercase tracking-[0.6em] mb-4">Request Dossier</p>
                    <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-[-0.05em] leading-[1.1] pt-2">
                        INITIALIZE <span className="text-[#C5A367] italic">ACCESS</span>
                    </h2>
                </div>

                <form onSubmit={handleAuditRequest} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input 
                      type="email" required value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="BUSINESS EMAIL" 
                      className="w-full bg-[#0A0A0A] border border-white/10 p-5 text-white font-bold text-xs uppercase tracking-widest placeholder:text-gray-700 focus:border-[#C5A367] focus:outline-none transition-colors"
                    />
                    <input 
                      type="text" required value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="COMPANY NAME" 
                      className="w-full bg-[#0A0A0A] border border-white/10 p-5 text-white font-bold text-xs uppercase tracking-widest placeholder:text-gray-700 focus:border-[#C5A367] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* New Message Textarea */}
                  <textarea 
                    rows="4"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="OPERATIONAL DETAILS / PARTNERSHIP PARAMETERS"
                    className="w-full bg-[#0A0A0A] border border-white/10 p-5 text-white font-bold text-xs uppercase tracking-widest placeholder:text-gray-700 focus:border-[#C5A367] focus:outline-none transition-colors resize-none"
                  ></textarea>

                  <button 
                    type="submit"
                    disabled={state.submitting}
                    className="w-full px-12 py-5 bg-[#C5A367] text-black font-black uppercase tracking-widest text-sm hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {state.submitting ? "VERIFYING ENCRYPTED DATA..." : "Submit Credentials"}
                  </button>
                </form>

                {state.errors.length > 0 && (
                  <p className="text-[#8B0000] text-[10px] font-black uppercase text-center mt-6 tracking-widest">
                    {state.errors[0]}
                  </p>
                )}

                <p className="text-[9px] font-black text-gray-800 uppercase tracking-[0.4em] mt-12 text-center">
                    INTERNAL DISTRIBUTION ONLY — EST. 2026
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Portfolio;