import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import MissionBriefing from "@/components/MissionBriefing";
import SelectMission from "@/components/SelectMission";
import Rules from "@/components/Rules";

import Sponsors from "@/components/Sponsors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-cyber-red selection:text-black scroll-smooth font-sans">
            <Navbar />
            <Hero />
            <Countdown />
            <MissionBriefing />
            <SelectMission />
            <Rules />

            <Sponsors />
            <Contact />
            <Footer />
        </main>
    );
}
