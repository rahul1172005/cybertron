import type { Metadata } from "next";
import { Rajdhani, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const rajdhani = Rajdhani({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-rajdhani",
    display: "swap",
});

const shareTechMono = Share_Tech_Mono({
    weight: ["400"],
    subsets: ["latin"],
    variable: "--font-share-tech-mono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "CYBERTRON CTF 2026",
    description: "Unleash the machine within. Cybercom CTF Registration.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${rajdhani.variable} ${shareTechMono.variable} bg-black text-cyber-white antialiased overflow-x-hidden selection:bg-cyber-red selection:text-black font-sans`}>

                {/* Global HUD Overlay */}
                <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
                    {/* Scanline Effect */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] pointer-events-none"></div>
                    {/* Vignette */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.4))]"></div>
                    {/* Decorative Borders */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyber-red opacity-50"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyber-red opacity-50"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyber-red opacity-50"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyber-red opacity-50"></div>
                </div>

                {children}
            </body>
        </html>
    );
}
