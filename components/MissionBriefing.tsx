"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MissionBriefing() {
    const items = [
        {
            id: 1,
            title: "23 & 24 FEBRUARY",
            subtitle: "Battle Dates",
            media: "/card1.jpg",
            type: "image",
            desc: "Assemble your elite team of 3 operatives. Cooperation is key to specialized problem solving.",
            transform: { scale: 4.3, x: 139, y: 10 }
        },
        {
            id: 2,
            title: "30 Hours Ops",
            subtitle: "Continuous Battle",
            media: "/card2.mp4",
            type: "video",
            desc: "A continuous 30-hour operation. Stamina and shift management will determine survival.",
            transform: { scale: 1.2, x: 5, y: 0 }
        },
        {
            id: 3,
            title: "CAPTURE THE FLAG",
            subtitle: "Team-Based CTF",
            media: "/card3.mp4",
            type: "video",
            desc: "Locate vulnerabilities, exploit systems, and retrieve the flags to score points.",
            transform: { scale: 1.15, x: -5, y: 5 }
        },
        {
            id: 4,
            title: "3 MEMBERS",
            subtitle: "Team Size",
            media: "/card4.jpg",
            type: "image",
            desc: "The operation commences at 0800 hours. Be ready for immediate deployment.",
            transform: { scale: 1.1, x: 0, y: 0 }
        },
    ];

    const FlipCard = ({ item }: { item: any }) => {
        const [isFlipped, setIsFlipped] = useState(false);

        return (
            <div
                className="group relative h-[400px] md:h-[450px] w-full cursor-pointer perspective-1000"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <motion.div
                    initial={false}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full relative preserve-3d"
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {/* Front Face */}
                    <div className="absolute inset-0 w-full h-full backface-hidden bg-black border border-white/10 group-hover:border-cyber-red transition-colors overflow-hidden flex flex-col" style={{ backfaceVisibility: "hidden" }}>
                        {/* Top Media */}
                        <div className="h-3/4 w-full relative overflow-hidden bg-black border-b border-cyber-red/   0">
                            {item.type === 'video' ? (
                                <video
                                    src={item.media}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="absolute inset-0 w-full h-full object-cover"
                                    style={{
                                        objectFit: 'cover',
                                        transform: `translate(${item.transform.x}px, ${item.transform.y}px) scale(${item.transform.scale})`,
                                        filter: 'grayscale(100%)',
                                    }}
                                />
                            ) : (
                                <div
                                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                                    style={{
                                        backgroundImage: `url(${item.media})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        transform: `translate(${item.transform.x}px, ${item.transform.y}px) scale(${item.transform.scale})`,
                                        filter: 'grayscale(100%)',
                                    }}
                                />
                            )}

                            <div className="absolute top-2 right-2 flex gap-1">
                                <div className="w-1 h-1 bg-cyber-red"></div>
                                <div className="w-1 h-1 bg-cyber-red opacity-50"></div>
                            </div>
                        </div>

                        {/* Bottom Content */}
                        <div className="h-1/4 w-full p-4 bg-black flex flex-col justify-center border-t border-cyber-red/20 relative">
                            <h3 className="font-cyber font-bold text-xl md:text-3xl text-white uppercase tracking-wider group-hover:text-cyber-red transition-colors">{item.title}</h3>
                            <p className="font-mono text-[10px] md:text-xs text-cyber-gray tracking-widest uppercase mt-1">// {item.subtitle}</p>
                        </div>
                    </div>

                    {/* Back Face */}
                    <div
                        className="absolute inset-0 w-full h-full backface-hidden bg-zinc-900 border-2 border-cyber-red p-6 md:p-8 flex flex-col justify-center items-center text-center transform rotate-y-180 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"
                        style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                        <div className="w-10 h-10 md:w-12 md:h-12 mb-4 md:mb-6 text-cyber-red border border-cyber-red flex items-center justify-center rounded-full">
                            <span className="font-mono text-lg md:text-xl">i</span>
                        </div>
                        <h3 className="font-cyber font-bold text-xl md:text-2xl text-white mb-2 md:mb-4 uppercase">{item.title}</h3>
                        <p className="font-mono text-xs md:text-sm text-cyber-white/80 leading-relaxed line-clamp-6 md:line-clamp-none">
                            {item.desc}
                        </p>
                        <div className="mt-4 md:mt-8 pt-4 border-t border-white/10 w-full">
                            <p className="font-mono text-[9px] md:text-[10px] text-cyber-gray uppercase">
                                STATUS: CLASSIFIED
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <section id="sessions" className="py-24 bg-black border-b border-white/5 relative">

            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <div className="relative mb-16 md:mb-20 text-center px-4">
                    <h2 className="font-cyber font-black text-4xl sm:text-6xl md:text-8xl text-white uppercase tracking-tighter relative z-10 text-shadow-glow">
                        MISSION BRIEFING
                    </h2>
                    <p className="font-mono text-cyber-red text-[10px] md:text-sm tracking-[0.3em] md:tracking-[0.5em] mt-2 bg-black inline-block px-4">
                        // SECURE_COMM_ENCRYPTED
                    </p>
                </div>

                {/* Flip Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-24">
                    {items.map((item) => (
                        <FlipCard key={item.id} item={item} />
                    ))}
                </div>

                {/* Prize Pool Module - Custom Background */}
                <div className="relative border-2 border-cyber-red/50 overflow-hidden group mx-4 md:mx-0">
                    <div
                        className="absolute inset-0 w-full h-full"
                        style={{
                            backgroundImage: "url('/card5.gif')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            transform: 'translate(0px, 0px) scale(1.1)',
                            filter: 'grayscale(100%)',
                        }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-black/90 via-black/60 to-black/90 md:from-black/80 md:via-black/40 md:to-black/80"></div>

                    {/* Content */}
                    <div className="relative z-10 p-8 md:p-16 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-10 md:gap-8">

                        <div className="w-full">
                            <h3 className="font-mono text-cyber-red text-xs md:text-sm tracking-[0.3em] mb-4 md:mb-2 animate-pulse">TOTAL_BOUNTY_POOL</h3>
                            <h2 className="font-cyber font-black text-6xl sm:text-7xl md:text-9xl text-white leading-none drop-shadow-[0_0_15px_rgba(255,0,51,0.5)]">₹30,000</h2>
                        </div>

                        <div className="flex flex-col gap-3 w-full md:w-auto md:items-end">
                            <div className="bg-cyber-red/10 border border-cyber-red/30 px-4 md:px-6 py-3 backdrop-blur-md">
                                <span className="font-cyber font-bold text-white text-base md:text-xl tracking-wider uppercase">+ EXCLUSIVE_SWAG</span>
                            </div>
                            <div className="bg-cyber-red/10 border border-cyber-red/30 px-4 md:px-6 py-3 backdrop-blur-md">
                                <span className="font-cyber font-bold text-white text-base md:text-xl tracking-wider uppercase">+ CERTIFICATES</span>
                            </div>
                        </div>

                    </div>

                    {/* Edge Decors */}
                    <div className="absolute top-0 left-0 w-6 h-6 md:w-8 md:h-8 border-t-4 border-l-4 border-cyber-red"></div>
                    <div className="absolute bottom-0 right-0 w-6 h-6 md:w-8 md:h-8 border-b-4 border-r-4 border-cyber-red"></div>
                </div>

            </div>
        </section>
    );
}
