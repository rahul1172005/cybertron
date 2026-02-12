"use client";
import React, { useState, useEffect } from 'react';

const rules = [
    "Maximum 3 members per team",
    "All challenges must be solved independently",
    "Flag sharing between teams is strictly prohibited",
    "Attacking the CTF infrastructure will result in disqualification",
    "Use of automated tools is allowed unless stated otherwise",
    "Brute-forcing the flag submission portal is prohibited",
    "Hints may be released periodically - stay tuned!",
    "All decisions by organizers are final",
    "Any form of cheating = PERMANENT BAN",
    "Have fun and learn something new!",
];

export default function Rules() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <section id="rules" className="py-24 bg-black border-t border-white/10 relative overflow-hidden">
            {/* Background Noise */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-12 md:mb-16 border-b border-cyber-red pb-4 gap-4">
                    <h2 className="font-cyber font-bold text-3xl sm:text-4xl md:text-6xl text-white text-center md:text-left">PROTOCOL_ENFORCEMENT</h2>
                    <p className="font-mono text-cyber-red text-[10px] md:text-sm mb-2 opacity-80 uppercase tracking-widest">READ_ONLY / MANDATORY</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

                    {/* Left: Visual Decor with card6 image */}
                    <div className="lg:col-span-5 relative min-h-[300px] md:min-h-[500px]">
                        <div className="h-full w-full relative overflow-hidden">
                            <div
                                className="absolute inset-0 bg-cover bg-center"
                                style={{
                                    backgroundImage: "url('/card6.png')",
                                    backgroundSize: 'cover',
                                    backgroundPosition: '50% 50%',
                                    backgroundRepeat: 'no-repeat',
                                    transform: isMobile ? 'translate(0px, 0px) scale(.9)' : 'translate(0px, 0px) scale(1.4)',
                                }}
                            ></div>

                            <div className="absolute bottom-8 left-8">
                                <div className="flex items-center gap-2 mb-4">
                                    <span className="font-mono text-red-500 text-xs tracking-widest"></span>
                                </div>
                                <p className="font-cyber text-xl md:text-2xl text-white uppercase leading-tight max-w-xs drop-shadow-md">
                                    <br />
                                    <br />
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Rules List */}
                    <div className="lg:col-span-7 space-y-1 md:space-y-2">
                        {rules.map((rule, index) => (
                            <div key={index} className="group flex items-start p-3 md:p-4 hover:bg-white/5 border-l-2 border-transparent hover:border-cyber-red transition-all cursor-default">
                                <span className="font-mono text-cyber-gray mr-4 md:mr-6 text-[10px] md:text-sm">0{index + 1}</span>
                                <p className="font-mono text-white text-sm md:text-lg group-hover:text-cyber-white transition-colors">
                                    {rule}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
}
