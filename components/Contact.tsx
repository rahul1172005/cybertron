"use client";
import React from 'react';

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-black border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6">

                <div className="mb-12 md:mb-16 text-center md:text-left">
                    <h2 className="font-cyber font-bold text-3xl sm:text-7xl text-white mb-2">EXECUTIVE</h2>
                    <p className="font-mono text-cyber-gray text-[10px] md:text-sm uppercase tracking-widest">// ESTABLISH_COMM_SECURE</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-white/10">

                    {/* Contact Card 1 */}
                    <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-colors group">
                        <p className="font-mono text-[10px] text-cyber-red mb-4 md:mb-6 uppercase tracking-[0.3em]">Coordinator</p>
                        <h3 className="font-cyber font-bold text-xl md:text-2xl text-white mb-1 group-hover:text-glow-white">DR. R. KRISHNAMOORTHY</h3>
                        <p className="font-mono text-[10px] text-cyber-gray uppercase">EXECUTIVE_LEAD</p>
                    </div>

                    {/* Contact Card 2 */}
                    <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-colors group">
                        <p className="font-mono text-[10px] text-cyber-red mb-4 md:mb-6 uppercase tracking-[0.3em]">Organizer</p>
                        <h3 className="font-cyber font-bold text-xl md:text-2xl text-white mb-1 group-hover:text-glow-white">N. SRIRAM</h3>
                        <p className="font-mono text-[10px] text-cyber-gray uppercase">SEC_OP_LEAD</p>
                    </div>

                    {/* Contact Card 3 */}
                    <div className="p-6 md:p-8 border-b md:border-b-0 md:border-r border-white/10 hover:bg-white/5 transition-colors group">
                        <p className="font-mono text-[10px] text-cyber-red mb-4 md:mb-6 uppercase tracking-[0.3em]">HQ_Coordinates</p>
                        <h3 className="font-mono text-xs md:text-sm text-white leading-relaxed mb-1 group-hover:text-glow-white">
                            Vengaivasal Main Road, <br className="hidden sm:block" /> Valli Nagar, Gowriwakkam, <br className="hidden sm:block" /> Sembakkam
                        </h3>
                    </div>

                    {/* Contact Card 4 */}
                    <div className="p-6 md:p-8 hover:bg-cyber-red/10 transition-colors group cursor-pointer relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-2 opacity-30 md:opacity-50">
                            <svg className="w-5 h-5 md:w-6 md:h-6 text-cyber-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </div>
                        <p className="font-mono text-[10px] text-cyber-red mb-4 md:mb-6 uppercase tracking-[0.3em]">Emergency_Line</p>
                        <a href="tel:+918015916569" className="font-cyber font-bold text-xl sm:text-3xl text-white group-hover:text-cyber-red transition-colors block">
                            +91 8015 916 569
                        </a>
                    </div>

                </div>
            </div>
        </section>
    );
}
