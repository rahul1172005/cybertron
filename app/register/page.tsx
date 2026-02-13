"use client";
import React, { useActionState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { submitRegistration } from "@/app/actions/register";

const initialState = {
    success: false,
    message: "",
};

export default function Register() {
    const [state, formAction, isPending] = useActionState(submitRegistration, initialState);

    useEffect(() => {
        if (state.success) {
            window.scrollTo(0, 0);
        }
    }, [state.success]);

    if (state.success) {
        return (
            <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center p-4">
                <Navbar />
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="border-4 border-cyber-red p-12 bg-black shadow-[0_0_50px_rgba(255,0,51,0.5)] relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                    <h1
                        className="text-4xl md:text-6xl text-cyber-red font-orbitron font-bold mb-4 glitch-text"
                        data-text="SUCCESS"
                    >
                        REGISTRATION INITIALIZED SUCCESSFULLY
                    </h1>
                    <p className="text-white font-mono text-xl mt-8 animate-pulse text-shadow-red">
                        &gt; AWAITING COMMAND_
                    </p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-12 px-8 py-3 bg-cyber-red text-black font-bold font-orbitron hover:bg-white transition-colors uppercase tracking-widest"
                    >
                        RETURN
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4 selection:bg-cyber-red selection:text-black">
            <Navbar />
            <div className="max-w-4xl mx-auto border-4 border-cyber-red p-6 md:p-12 bg-black relative shadow-[0_0_20px_rgba(255,0,51,0.2)]">
                <div className="absolute top-0 left-0 w-full h-2 bg-cyber-red animate-pulse"></div>

                <h1 className="text-3xl md:text-6xl font-orbitron font-black text-cyber-red mb-12 text-center uppercase tracking-widest border-b-2 border-cyber-gray pb-8">
                    INITIALIZE REGISTRATION
                    {state.message && !state.success && (
                        <span className="block text-sm text-red-500 mt-2 font-mono normal-case tracking-normal">{state.message}</span>
                    )}
                </h1>

                <form action={formAction} className="space-y-8 font-mono">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="md:col-span-2">
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm md:text-base">
                                Team Name
                            </label>
                            <input
                                required
                                type="text"
                                name="teamName"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-gray-700 hover:border-white"
                                placeholder="ENTER TEAM NAME"
                            />
                        </div>

                        {/* Member 1 */}
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 1 Name
                            </label>
                            <input
                                required
                                type="text"
                                name="member1Name"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="NAME"
                            />
                        </div>
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 1 Email
                            </label>
                            <input
                                required
                                type="email"
                                name="member1Email"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="EMAIL"
                            />
                        </div>

                        {/* Member 2 */}
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 2 Name
                            </label>
                            <input
                                required
                                type="text"
                                name="member2Name"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="NAME"
                            />
                        </div>
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 2 Email
                            </label>
                            <input
                                required
                                type="email"
                                name="member2Email"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="EMAIL"
                            />
                        </div>

                        {/* Member 3 */}
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 3 Name
                            </label>
                            <input
                                required
                                type="text"
                                name="member3Name"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="NAME"
                            />
                        </div>
                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Member 3 Email
                            </label>
                            <input
                                required
                                type="email"
                                name="member3Email"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="EMAIL"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                College Name
                            </label>
                            <input
                                required
                                type="text"
                                name="collegeName"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="COLLEGE NAME"
                            />
                        </div>

                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Phone Number
                            </label>
                            <input
                                required
                                type="tel"
                                name="phoneNumber"
                                className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all placeholder-zinc-800"
                                placeholder="+91 XXXXXXXXXX"
                            />
                        </div>

                        <div>
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Domain Interest
                            </label>
                            <div className="relative">
                                <select
                                    name="domainInterest"
                                    className="w-full bg-black border-2 border-cyber-gray text-white p-4 focus:border-cyber-red focus:shadow-[0_0_15px_rgba(255,0,51,0.5)] outline-none transition-all appearance-none cursor-pointer hover:bg-zinc-900"
                                >
                                    <option>Web Exploitation</option>
                                    <option>Cryptography</option>
                                    <option>Reverse Engineering</option>
                                    <option>Forensics</option>
                                    <option>OSINT</option>
                                    <option>Miscellaneous</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-cyber-red">
                                    <svg
                                        className="fill-current h-4 w-4"
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-cyber-red font-bold mb-2 uppercase tracking-wider text-sm">
                                Upload ID Proof (Optional)
                            </label>
                            <div className="relative border-2 border-dashed border-cyber-gray hover:border-cyber-red transition-all p-8 text-center cursor-pointer bg-zinc-900/30">
                                <input
                                    type="file"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div className="text-cyber-gray group-hover:text-white">
                                    <span className="text-2xl block mb-2">📂</span>
                                    <span className="font-mono text-sm uppercase">
                                        Click or Drag to Upload
                                    </span>
                                </div>
                            </div>
                            <p className="text-xs text-cyber-gray mt-2">
                                *File upload is currently visual only.
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full mt-12 px-8 py-6 bg-cyber-red text-black font-black font-orbitron text-xl uppercase tracking-widest hover:bg-white transition-all hover:shadow-[0_0_30px_rgba(255,0,51,0.6)] clip-path-polygon relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-0"></div>
                        <span className="relative z-10 text-shadow-none group-hover:text-black">
                            {isPending ? "INITIALIZING..." : "INITIALIZE REGISTRATION"}
                        </span>
                    </button>
                </form>
            </div>
        </div>
    );
}
