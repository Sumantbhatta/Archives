import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ScribbleUnderline } from './Scribbles';

const HeroSection = () => {
    return (
        <section className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-[#FDFBF7]">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 bg-paper opacity-40 mix-blend-multiply pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 text-center flex flex-col items-center gap-8 p-6">

                {/* Animated Intro Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative"
                >
                    <h1 className="font-tunga text-7xl md:text-9xl text-charcoal/90 leading-tight">
                        ಅಮ್ಮನ <br />
                        <span className="text-6xl md:text-8xl text-charcoal/70">ಕವನಗಳು</span>
                    </h1>

                    {/* Decorative English subtitle (optional, kept subtle) */}
                    <span className="absolute -bottom-8 right-0 font-caveat text-xl text-charcoal/40 transform -rotate-6">
                        Amma's Poems
                    </span>

                    {/* Scribble decoration */}
                    <ScribbleUnderline className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 text-butter/60" />
                </motion.div>

                {/* Description / Quote */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="font-tunga text-2xl md:text-3xl text-charcoal/60 max-w-lg mt-12 leading-relaxed"
                >
                    ಭಾವನೆಗಳ ಬುತ್ತಿ, ಅಕ್ಷರಗಳ ರೂಪದಲ್ಲಿ...
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 flex flex-col items-center gap-2 text-charcoal/30"
            >
                <span className="font-tunga text-lg tracking-widest"> ಮುಂದೆ ಓದಿ (Read)</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                >
                    <ChevronDown size={32} />
                </motion.div>
            </motion.div>

        </section>
    );
};

export default HeroSection;
