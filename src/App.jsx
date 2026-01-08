import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import PoemCard from './components/PoemCard';
import SketchbookCarousel from './components/SketchbookCarousel';
import { poemsData } from './data/poemsData';
import CustomCursor from './components/CustomCursor';
import HeroSection from './components/HeroSection';
import AuthorProfile from './components/AuthorProfile';

function App() {
    const [showSplash, setShowSplash] = useState(true);
    const [selectedPoemId, setSelectedPoemId] = useState(0);
    const [showProfile, setShowProfile] = useState(false);

    const selectedPoem = poemsData.find(p => p.id === selectedPoemId);

    return (
        <>
            <CustomCursor />
            <AnimatePresence mode="wait">
                {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
                {showProfile && <AuthorProfile onClose={() => setShowProfile(false)} />}
            </AnimatePresence>

            {!showSplash && (
                <motion.div
                    className="min-h-screen flex flex-col relative"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    {/* Header */}
                    <header className="fixed top-0 left-0 right-0 p-6 md:p-10 flex justify-between items-center z-50 w-full pointer-events-none">
                        {/* Note: Pointer events none to let clicks pass through to Hero, but we might want header interactive later. 
                           For now, fixed header overlays the hero nicely. */}
                        <motion.div
                            layoutId="app-logo"
                            className="w-40 md:w-52 opacity-90 pointer-events-auto"
                        >
                            <img src="/logo.png" alt="Archive" className="w-full h-auto" />
                        </motion.div>

                        <motion.div
                            layoutId="roopa-signature"
                            onClick={() => setShowProfile(true)}
                            className="font-patrick text-2xl md:text-3xl bg-butter/50 px-8 py-3 rounded-full border border-charcoal/10 backdrop-blur-sm -mt-4 shadow-sm pointer-events-auto cursor-pointer hover:bg-butter/80 hover:scale-105 transition-all"
                        >
                            Roopa Bhat
                        </motion.div>
                    </header>

                    <main className="flex-grow flex flex-col items-center justify-center relative">
                        {/* 1. Landing / Cover Page */}
                        <HeroSection />

                        {/* 2. The Main Poem Content (Scrolls into view) */}
                        <PoemCard poem={selectedPoem} />
                    </main>

                    <SketchbookCarousel
                        poems={poemsData}
                        onSelect={setSelectedPoemId}
                    />
                </motion.div>
            )}
        </>
    );
}

export default App;
