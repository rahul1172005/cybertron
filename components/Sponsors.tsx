"use client";
import React from 'react';

export default function Sponsors() {
    return (
        <section className="py-20 bg-black border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="font-mono text-xs text-cyber-gray mb-8 tracking-[0.3em] uppercase">Trusted_By_Partners</p>

                <div className="flex flex-wrap justify-center gap-6 md:gap-12 opacity-50 hover:opacity-100 transition-opacity duration-500">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="w-32 md:w-40 h-16 md:h-20 border border-white/10 flex items-center justify-center grayscale hover:grayscale-0 hover:border-cyber-red transition-all cursor-pointer">
                            <span className="font-mono text-[10px] md:text-xs text-white">[ LOGO_PLACEHOLDER ]</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
