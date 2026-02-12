"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 2000);
    }, []);

    if (!loading) return null;

    return (
        <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center font-terminal text-cyber-red">
            <div className="text-center">
                <p className="text-4xl animate-pulse text-shadow-glow">INITIALIZING SYSTEM...</p>
                <p className="mt-4 text-xl text-cyber-gray">LOADING ASSETS [||||||||||||||||||]</p>
            </div>
        </div>
    );
}
