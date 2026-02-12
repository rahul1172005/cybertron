"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Reusable Panel Component
const CyberPanel = ({ title, children, className, onClick }: { title: string, children: React.ReactNode, className?: string, onClick?: () => void }) => (
    <div className={`relative bg-black border border-white/10 p-1 ${className}`} onClick={onClick}>
        {/* Header Bar */}
        <div className="bg-zinc-900/50 p-2 flex justify-between items-center mb-1 border-b border-white/5">
            <div className="flex items-center gap-2">
                <div className="w-1 h-3 md:h-4 bg-cyber-red"></div>
                <h3 className="font-mono text-[10px] md:text-sm text-cyber-white tracking-widest uppercase truncate max-w-[150px] md:max-w-none">{title}</h3>
            </div>
            <div className="flex gap-1">
                <div className="w-1 h-1 bg-cyber-gray rounded-full"></div>
                <div className="w-1 h-1 bg-cyber-gray rounded-full"></div>
                <div className="w-1 h-1 bg-cyber-gray rounded-full"></div>
            </div>
        </div>
        {/* Main Content Area */}
        <div className="relative bg-black/80 backdrop-blur-sm p-4 h-full border-l border-r border-white/5 overflow-hidden">
            {children}
            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(transparent_1px,#000_1px)] bg-[size:100%_4px] opacity-10 pointer-events-none"></div>
        </div>
        {/* Bottom Bar */}
        <div className="h-1 w-full bg-cyber-red/20 mt-1 relative overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-cyber-red animate-pulse-slow"></div>
        </div>
    </div>
);

const domains = [
    { name: "Web Exploitation", category: "WEB_XPL", diff: "MEDIUM", desc: "Injection flaws, broken authentication, sensitive data exposure." },
    { name: "Cryptography", category: "CRYPTO", diff: "HARD", desc: "Encryption algorithms, hashing functions, cryptanalysis." },
    { name: "Reverse Engineering", category: "REV_ENG", diff: "EXPERT", desc: "Assembly language, decompilation, binary instrumentation." },
    { name: "Forensics", category: "FORENSICS", diff: "MEDIUM", desc: "File format analysis, steganography, memory dump analysis." },
    { name: "OSINT", category: "OSINT", diff: "EASY", desc: "Public data gathering, social media intelligence, geolocation." },
    { name: "Miscellaneous", category: "MISC", diff: "VARIES", desc: "Programming, logic puzzles, encoded data, pattern recognition." },
];

export default function SelectMission() {
    return (
        <section className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-6">

                <div className="mb-12 md:mb-16 flex flex-col md:flex-row items-center md:items-end justify-between border-b border-white/10 pb-4 gap-4">
                    <div className="text-center md:text-left">
                        <h2 className="font-cyber font-bold text-3xl sm:text-5xl text-white mb-2">OPERATIONAL DOMAINS</h2>
                        <p className="font-mono text-cyber-red text-[10px] md:text-sm tracking-widest uppercase">// TARGET_VECTORS_DECRYPTED</p>
                    </div>
                    <div className="font-mono text-[9px] md:text-xs text-cyber-gray text-center md:text-right">
                        SYS_TIME: SYNCED <br />
                        AUTH_LEVEL: GUEST
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {domains.map((domain, index) => (
                        <CyberPanel key={index} title={`TARGET_0${index + 1} // ${domain.category}`} className="group cursor-pointer">
                            <div className="flex flex-col h-full justify-between min-h-[180px] md:min-h-[220px] relative">

                                {/* Normal State */}
                                <div className="group-hover:opacity-10 transition-opacity duration-300">
                                    <h3 className="font-cyber font-bold text-2xl sm:text-4xl text-white mb-4 transition-colors">
                                        {domain.name}
                                    </h3>
                                    <p className="font-mono text-[10px] text-cyber-gray mb-6 uppercase tracking-widest">
                                        [ CLICK_FOR_INTEL ]
                                    </p>
                                </div>

                                {/* Hover State Overlay */}
                                <div className="absolute inset-0 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="font-mono text-[10px] text-cyber-red mb-2 uppercase tracking-widest">
                                        &gt; DECRYPTED_INTEL:
                                    </p>
                                    <p className="font-mono text-xs md:text-sm text-white leading-relaxed border-l-2 border-cyber-red pl-4">
                                        {domain.desc}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                                    <span className="font-mono text-[10px] text-cyber-red bg-cyber-red/10 px-2 py-1">
                                        LVL: {domain.diff}
                                    </span>
                                    <span className="font-mono text-[9px] md:text-xs text-cyber-gray group-hover:translate-x-1 transition-transform group-hover:text-white">
                                        INIT_SEQUENCE &gt;
                                    </span>
                                </div>

                            </div>
                        </CyberPanel>
                    ))}
                </div>
            </div>
        </section>
    );
}
