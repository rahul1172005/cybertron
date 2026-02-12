"use client";
import React, { useState } from "react";
import Navbar from "@/components/Navbar";

export default function Verify() {
    const [status, setStatus] = useState<"idle" | "granted" | "denied">("idle");
    const [loading, setLoading] = useState(false);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStatus(Math.random() > 0.5 ? "granted" : "denied");
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-black text-white pt-32 px-4 flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
            <Navbar />

            <div className="max-w-xl w-full border-4 border-cyber-red p-8 md:p-12 bg-black relative shadow-[0_0_20px_rgba(255,0,51,0.2)] z-10">
                <h1 className="text-2xl md:text-4xl font-orbitron font-bold text-cyber-red mb-8 text-center uppercase tracking-widest border-b border-cyber-gray pb-6">
                    VERIFY REGISTRATION
                </h1>

                {status === "idle" && (
                    <form onSubmit={handleVerify} className="space-y-8">
                        <div>
                            <label className="block text-cyber-red font-mono font-bold mb-4 uppercase tracking-wider text-sm">Enter Email or Unique Team ID</label>
                            <input required type="text" className="w-full bg-black border-2 border-cyber-gray text-white p-5 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all font-mono text-lg text-center tracking-widest placeholder-zinc-800" placeholder="ID-XXXX-XXXX" />
                        </div>
                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full px-8 py-4 bg-black border-2 border-cyber-red text-cyber-red font-black font-orbitron text-lg uppercase tracking-widest hover:bg-cyber-red hover:text-black transition-all hover:shadow-[0_0_30px_rgba(255,0,51,0.6)] disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                        >
                            <span className="relative z-10">{loading ? "VERIFYING..." : "VERIFY STATUS"}</span>
                        </button>
                    </form>
                )}

                {status === "granted" && (
                    <div className="text-center animate-pulse py-8">
                        <div className="text-7xl mb-6 text-green-500 mx-auto">🔓</div>
                        <h2 className="text-4xl font-orbitron font-bold text-green-500 mb-4 tracking-tighter">ACCESS GRANTED</h2>
                        <p className="font-mono text-white text-lg border-t border-green-900 pt-4">Registration confirmed.</p>
                        <p className="font-mono text-cyber-gray mt-2 text-sm uppercase">Welcome, Operator.</p>
                        <button onClick={() => setStatus("idle")} className="mt-8 text-xs text-cyber-gray hover:text-white underline font-mono uppercase tracking-widest">VERIFY ANOTHER ID</button>
                    </div>
                )}

                {status === "denied" && (
                    <div className="text-center animate-pulse py-8">
                        <div className="text-7xl mb-6 text-red-600 mx-auto">🚫</div>
                        <h2 className="text-4xl font-orbitron font-bold text-red-600 mb-4 tracking-tighter">ACCESS DENIED</h2>
                        <p className="font-mono text-white text-lg border-t border-red-900 pt-4">ID not found.</p>
                        <p className="font-mono text-cyber-gray mt-2 text-sm uppercase">Invalid credentials.</p>
                        <button onClick={() => setStatus("idle")} className="mt-8 text-xs text-cyber-gray hover:text-white underline font-mono uppercase tracking-widest">TRY AGAIN</button>
                    </div>
                )}
            </div>
        </div>
    );
}
