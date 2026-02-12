"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Countdown() {
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const targetDate = new Date("2026-02-23T00:00:00").getTime();
        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            if (distance < 0) {
                clearInterval(interval);
                return;
            }
            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000),
            });
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const TimeUnit = ({ label, value, isSeconds = false }: { label: string; value: number, isSeconds?: boolean }) => {
        const [isGlitching, setIsGlitching] = useState(false);
        const [decodingText, setDecodingText] = useState("");

        // Decoding effect for non-seconds
        useEffect(() => {
            if (!isSeconds) {
                let iteration = 0;
                const target = String(value).padStart(2, '0');
                const interval = setInterval(() => {
                    setDecodingText(
                        target.split("")
                            .map(() => Math.floor(Math.random() * 10).toString())
                            .join("")
                    );
                    if (iteration > 5) {
                        clearInterval(interval);
                        setDecodingText(target);
                    }
                    iteration++;
                }, 50);
                return () => clearInterval(interval);
            } else {
                setDecodingText(String(value).padStart(2, '0'));
            }
        }, [value, isSeconds]);

        return (
            <div className="flex flex-col items-center">
                <div className={`relative group w-24 h-28 md:w-36 md:h-44 bg-black border border-white/10 overflow-hidden transition-all duration-300 ${isSeconds ? 'border-cyber-red/50 shadow-[inset_0_0_15px_rgba(255,0,51,0.1)]' : 'hover:border-white/30'}`}>

                    {/* Tactical Corner Accents */}
                    <div className={`absolute top-0 left-0 w-1.5 h-1.5 border-t border-l ${isSeconds ? 'border-cyber-red' : 'border-white/40'}`}></div>
                    <div className={`absolute top-0 right-0 w-1.5 h-1.5 border-t border-r ${isSeconds ? 'border-cyber-red' : 'border-white/40'}`}></div>
                    <div className={`absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l ${isSeconds ? 'border-cyber-red' : 'border-white/40'}`}></div>
                    <div className={`absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r ${isSeconds ? 'border-cyber-red' : 'border-white/40'}`}></div>

                    {/* Scanning HUD Line */}
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-cyber-red/30 animate-scan pointer-events-none"></div>

                    {/* Metadata Labels */}
                    <div className="absolute top-2 left-3 flex items-center gap-1.5 opacity-30 group-hover:opacity-60 transition-opacity">
                        <div className={`w-1 h-1 rounded-full ${isSeconds ? 'bg-cyber-red animate-pulse' : 'bg-white'}`}></div>
                        <span className="text-[8px] font-mono text-white tracking-[0.2em]">{isSeconds ? "REAL_TIME" : "SYNCED_OBJ"}</span>
                    </div>

                    <div className="absolute bottom-2 right-3 opacity-20 group-hover:opacity-40 transition-opacity">
                        <span className="text-[8px] font-mono text-white tracking-widest">MEM_ADDR: 0x{value.toString(16).toUpperCase()}</span>
                    </div>

                    {/* Main Numerical Value */}
                    <div className="h-full w-full flex items-center justify-center pt-4">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={value}
                                initial={isSeconds ? { scale: 1.1, opacity: 0.8, x: [0, -2, 2, 0] } : { opacity: 0 }}
                                animate={{ scale: 1, opacity: 1, x: 0 }}
                                exit={isSeconds ? { scale: 0.9, opacity: 0, x: [0, 2, -2, 0] } : { opacity: 0 }}
                                transition={{ duration: 0.1 }}
                                className="relative"
                            >
                                <span className={`font-mono font-bold text-5xl md:text-7xl tracking-tighter ${isSeconds ? 'text-cyber-red text-glow' : 'text-white'}`}>
                                    {decodingText}
                                </span>

                                {isSeconds && (
                                    <motion.div
                                        className="absolute inset-0 bg-cyber-red/20 blur-xl scale-150 opacity-0 group-hover:opacity-40 transition-opacity"
                                    ></motion.div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Structural Grid lines inside container */}
                    <div className="absolute inset-0 border-x border-white/[0.03] mx-4 pointer-events-none"></div>
                    <div className="absolute inset-0 border-y border-white/[0.03] my-4 pointer-events-none"></div>
                </div>

                {/* External Subtitle Label */}
                <div className="mt-4 flex flex-col items-center">
                    <span className={`text-[10px] md:text-xs font-cyber font-black tracking-[0.5em] transition-colors ${isSeconds ? 'text-cyber-red' : 'text-zinc-500'}`}>
                        {label}
                    </span>
                    <div className={`h-[1px] w-4 mt-1 bg-current opacity-30 ${isSeconds ? 'animate-pulse' : ''}`}></div>
                </div>
            </div>
        );
    };

    return (
        <section className="py-24 bg-black relative overflow-hidden">
            {/* Subtle HUD background */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] cyber-grid-bg"></div>

            {/* Corner Decorative Elements for Section */}
            <div className="absolute top-10 left-10 w-32 h-32 border-t border-l border-white/10 pointer-events-none"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 border-b border-r border-white/10 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">
                {/* Header Information */}
                <div className="mb-16 md:mb-24 flex flex-col items-center">
                    <div className="flex flex-col items-center gap-2 mb-6">
                        <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent via-cyber-red to-transparent"></div>
                        <span className="font-mono text-[10px] md:text-xs text-cyber-red tracking-[0.4em] md:tracking-[0.6em] uppercase flex items-center gap-2 md:gap-3">
                            <span className="animate-pulse text-sm md:text-lg font-bold">·</span>
                            TIME_AUTO_SYNC
                            <span className="animate-pulse text-sm md:text-lg font-bold">·</span>
                        </span>
                        <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent via-cyber-red to-transparent"></div>
                    </div>

                    <h2 className="text-white font-cyber font-black text-4xl sm:text-6xl md:text-8xl tracking-tighter uppercase leading-none text-center">
                        COUNT<span className="text-cyber-red opacity-80">DOWN</span>
                    </h2>
                </div>

                {/* Countdown Display */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-12 max-w-5xl mx-auto px-2 md:px-0">
                    <TimeUnit label="DAYS" value={timeLeft.days} />
                    <TimeUnit label="HOURS" value={timeLeft.hours} />
                    <TimeUnit label="MINS" value={timeLeft.minutes} />
                    <TimeUnit label="SECS" value={timeLeft.seconds} isSeconds={true} />
                </div>

                {/* Tactical Footer Elements */}
                <div className="mt-32 border-t border-white/5 pt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <span className="text-white/40">NODE_STATUS: <span className="text-red-500">ENCRYPTED</span></span>
                        <span>LATENCY: 14MS</span>
                    </div>
                    <div className="flex flex-col items-center justify-center gap-2">
                        <div className="w-16 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <div className="h-full bg-cyber-red w-3/4 animate-pulse"></div>
                        </div>
                        <span className="text-cyber-red/60 text-center">SYNCING_DECODING_ALGORITHM_V4.0</span>
                    </div>
                    <div className="flex flex-col items-center md:items-end gap-1">
                        <span className="text-white/40">GEO_ZONE: PACIFIC_HUB</span>
                        <span>UID: XF-9021-RTX</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
