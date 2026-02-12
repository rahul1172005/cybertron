import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                cyber: {
                    black: "#020202",
                    red: "#ff0033",
                    dark: "#0a0a0a",
                    white: "#e0e0e0",
                    gray: "#555555",
                },
            },
            fontFamily: {
                cyber: ["var(--font-rajdhani)"],
                mono: ["var(--font-share-tech-mono)"],
            },
            letterSpacing: {
                widest: '.2em',
            },
            backgroundImage: {
                "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
            },
            animation: {
                "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
                "glitch": "glitch 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite",
                "scan": "scan 3s linear infinite",
                "scan-y": "scan-y 2s linear infinite",
            },
            keyframes: {
                glitch: {
                    "0%": { transform: "translate(0)" },
                    "20%": { transform: "translate(-2px, 2px)" },
                    "40%": { transform: "translate(-2px, -2px)" },
                    "60%": { transform: "translate(2px, 2px)" },
                    "80%": { transform: "translate(2px, -2px)" },
                    "100%": { transform: "translate(0)" },
                },
                scan: {
                    "0%": { top: "0" },
                    "100%": { top: "100%" },
                },
                "scan-y": {
                    "0%": { transform: "translateY(0)" },
                    "100%": { transform: "translateY(40px)" }, // Height of the button approx
                }
            },
        },
    },
    plugins: [],
};
export default config;
