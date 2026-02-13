"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
    { name: "HOME", path: "/" },
    { name: "SESSIONS", path: "/#sessions" },
    { name: "RULES", path: "/#rules" },
    { name: "CONTACT", path: "/#contact" },
    { name: "REGISTER", path: "/register" },
    { name: "VERIFY", path: "/verify" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
            <div className="max-w-[1400px] mx-auto px-6">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Area */}
                    <div className="flex-shrink-0 flex items-center gap-3 group cursor-pointer">
                        <div className="relative w-8 h-8 flex items-center justify-center border border-cyber-red/30 group-hover:border-cyber-red transition-colors">
                            <div className="w-2 h-2 bg-cyber-red animate-pulse"></div>
                            <div className="absolute top-0 left-0 w-1 h-1 bg-white"></div>
                            <div className="absolute bottom-0 right-0 w-1 h-1 bg-white"></div>
                        </div>
                        <div className="flex flex-col">
                            <Link href="/" className="font-cyber font-bold text-3xl tracking-wider text-white group-hover:text-shadow-glow transition-all">
                                CYBERTRON
                            </Link>
                            <span className="text-[10px] text-cyber-red font-mono tracking-[0.3em] uppercase opacity-70"></span>
                        </div>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-1">
                        <div className="flex items-center space-x-1">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.path}
                                    className="relative px-5 py-2 group overflow-hidden"
                                >
                                    <span className="relative z-10 font-mono text-sm font-bold text-cyber-gray group-hover:text-white transition-colors duration-300 tracking-widest">{item.name}</span>
                                    {/* Hover Decoration */}
                                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-cyber-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                                    <div className="absolute top-0 right-0 w-[2px] h-[40%] bg-cyber-red transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top delay-75"></div>
                                </Link>
                            ))}
                        </div>
                        {/* Login/Status Indicator */}
                        <div className="ml-8 pl-8 border-l border-white/10 flex items-center gap-3">

                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-cyber-red hover:text-white focus:outline-none"
                        >
                            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="1" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-black border-t border-cyber-red/30 absolute w-full">
                    <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.path}
                                className="text-cyber-gray hover:text-white hover:bg-white/5 block px-3 py-4 text-lg font-cyber font-bold tracking-widest border-l-2 border-transparent hover:border-cyber-red transition-all"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}
