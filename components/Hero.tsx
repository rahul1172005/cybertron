"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -150]);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pb-20 pt-24 md:pt-32">
            {/* Background Elements */}
            <div className="absolute inset-0 cyber-grid-bg opacity-10 pointer-events-none"></div>

            {/* Hero Background Image - Inline Styles for Mobile precision */}
            <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none"
                style={{
                    backgroundImage: "url('/heroimage1 (1).png')",
                    transform: isMobile
                        ? 'translateY(-20px) scale(2.2)'
                        : 'translateY(115px) scale(2.3)',
                }}
            ></div>

            <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-red to-transparent opacity-50"></div>

            {/* Animated Rings - Hidden on small mobile */}
            <motion.div style={{ y: y1, rotate: 20 }} className="hidden md:block absolute -left-20 top-40 w-[500px] h-[500px] border border-cyber-gray/20 rounded-full animate-pulse-slow pointer-events-none"></motion.div>
            <motion.div style={{ y: y2, rotate: -15 }} className="hidden md:block absolute -right-20 bottom-40 w-[600px] h-[600px] border border-cyber-red/10 rounded-full pointer-events-none"></motion.div>

            <div className="relative z-10 w-full max-w-7xl px-4 md:px-6 flex flex-col items-center">

                {/* Main Title Block */}
                <div className="relative text-center mb-8 md:mb-16 group w-full">
                    {/* Glitch Layers */}
                    <h1 className="relative font-cyber font-black text-5xl sm:text-6xl md:text-9xl tracking-tighter text-white z-20 mix-blend-screen leading-[0.9]">
                        <br />
                        <span className="text-cyber-red text-glow"></span>
                    </h1>

                    <h1 className="absolute top-0 left-0 w-full font-cyber font-black text-5xl sm:text-6xl md:text-9xl tracking-tighter text-blue-500 opacity-0 group-hover:opacity-70 group-hover:translate-x-[2px] transition-all z-10 mix-blend-screen leading-[0.9]">
                        <br />

                    </h1>
                    <h1 className="absolute top-0 left-0 w-full font-cyber font-black text-5xl sm:text-6xl md:text-9xl tracking-tighter text-red-500 opacity-0 group-hover:opacity-70 group-hover:-translate-x-[2px] transition-all z-10 mix-blend-screen leading-[0.9]">
                        <br />

                    </h1>
                </div>

                <div className="h-4 md:h-8 mb-4 md:mb-16"></div>

                {/* Action Buttons */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-12 w-full max-w-sm md:max-w-none justify-center items-center mt-8 px-4">
                    {/* PRIMARY BUTTON: INITIALIZE_REGISTRATION (SOLID RED) */}
                    <Link href="/register" className="w-full md:w-auto">
                        <button className="relative w-full md:min-w-[340px] group transition-all duration-300">
                            <div className="absolute inset-0 bg-cyber-red border border-white/20 clip-corner-tr group-hover:brightness-110 group-hover:shadow-[0_0_40px_rgba(255,0,51,0.6)] transition-all duration-300"></div>

                            <div className="absolute top-0 left-0 w-full h-[3px] bg-white/40 opacity-0 group-hover:opacity-100 animate-scan pointer-events-none z-20"></div>

                            <div className="absolute -top-3 left-4 px-2 bg-black border border-cyber-red text-[10px] text-cyber-white font-mono tracking-tighter z-20">
                                ACCESS: LEVEL_ELITE
                            </div>
                            <div className="hidden sm:block absolute -bottom-3 right-4 px-2 bg-black border border-white/40 text-[10px] text-white/60 font-mono tracking-tighter z-20">
                                CMD: AWAITING_INPUT
                            </div>

                            <span className="relative z-10 flex flex-col items-start px-6 md:px-8 py-4">
                                <span className="text-[9px] md:text-[10px] text-white/60 font-mono mb-1 uppercase tracking-[0.3em]">-- AUTH_STREAM --</span>
                                <span className="flex items-center justify-between w-full text-white font-cyber font-bold text-lg md:text-xl tracking-widest uppercase text-left">
                                    <span>INITIALIZE_REG</span>
                                    <span className="text-white animate-pulse">#_</span>
                                </span>
                            </span>
                        </button>
                    </Link>

                    {/* SECONDARY BUTTON: VERIFY_STATUS (SOLID WHITE) */}
                    <Link href="/verify" className="w-full md:w-auto">
                        <button className="relative w-full md:min-w-[340px] group overflow-visible transition-all duration-300">
                            <div className="absolute inset-0 bg-white border border-cyber-red/20 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 rounded-sm"></div>

                            <div className="absolute -top-[2px] -left-[2px] w-4 h-4 border-t-2 border-l-2 border-cyber-red z-20"></div>
                            <div className="absolute -bottom-[2px] -right-[2px] w-4 h-4 border-b-2 border-r-2 border-cyber-red z-20"></div>

                            <div className="hidden sm:block absolute top-1/2 -left-3 -translate-y-1/2 w-2 h-1/2 bg-white border-l border-black/10"></div>
                            <div className="hidden sm:block absolute top-1/2 -right-3 -translate-y-1/2 w-2 h-1/2 bg-white border-r border-black/10"></div>

                            <div className="absolute bottom-full right-0 mb-1 text-[9px] text-cyber-red font-mono font-bold flex items-center gap-1">
                                <span className="animate-pulse">●</span> LIVE_FEED
                            </div>

                            <span className="relative z-10 flex items-center justify-between px-6 md:px-8 py-5">
                                <span className="text-black font-mono text-base md:text-lg tracking-widest font-black uppercase">
                                    [ VERIFY_LOGS ]
                                </span>
                                <div className="flex gap-1">
                                    <div className="w-1.5 h-4 bg-black/10 group-hover:bg-cyber-red transition-all"></div>
                                    <div className="w-1.5 h-4 bg-black/10 group-hover:bg-cyber-red delay-75 transition-all"></div>
                                    <div className="w-1.5 h-4 bg-cyber-red"></div>
                                </div>
                            </span>
                        </button>
                    </Link>
                </div>

                {/* Enhanced Decorative Footer */}
                <div className="mt-20 md:mt-32 w-full flex flex-col md:flex-row justify-between items-center md:items-end gap-4 font-mono text-[9px] md:text-[10px] text-cyber-gray opacity-60 px-4">
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <span>COORDS: 13.0827° N, 80.2707° E</span>
                        <span>ZONE: ASIA_PACIFIC</span>
                    </div>
                    <div className="hidden md:flex flex-col gap-1 text-right">
                        <span>ENCRYPTION: AES-256</span>
                        <span>STATUS: ONLINE</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
