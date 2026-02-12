"use client";
import React from "react";

export default function Footer() {
    return (
        <footer className="bg-black py-16 md:py-24 border-t border-cyber-red/20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">

                <h1 className="font-cyber font-black text-[18vw] md:text-[12vw] leading-none text-zinc-900 select-none pointer-events-none opacity-30 md:opacity-50 tracking-tighter">
                    CYBERCOM
                </h1>

                <div className="mt-12 md:mt-16 flex flex-col items-center gap-4">
                    <div className="flex items-center gap-3">

                        <span className="font-mono text-[10px] text-zinc-500 tracking-[0.4em]"></span>

                    </div>
                    <p className="font-mono text-[9px] md:text-[10px] text-zinc-400 uppercase tracking-widest text-center">
                        DESIGNED_BY_<span className="text-cyber-red font-bold">ZAPSTERS</span> // 2026 // ALL_RIGHTS_RESERVED
                    </p>
                </div>
            </div>
        </footer>
    );
}
