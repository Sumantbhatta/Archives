import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ScribbleCircle, ScribbleUnderline, ScribbleStar } from './Scribbles';

const SplashScreen = ({ onComplete }) => {

    useEffect(() => {
        // Keep splash screen for 4.1 seconds to let the GIF play just enough (avoid loop)
        const timer = setTimeout(() => {
            onComplete();
        }, 4100);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
        >
            {/* Main Content Wrapper */}
            <div className="relative">
                {/* Main Animation - Morphs into Logo */}
                <motion.img
                    layoutId="app-logo"
                    src="/hello_waving.gif"
                    alt="Hello (Kannada/English)"
                    className="w-72 md:w-96 object-contain relative z-10"
                />

                {/* Retro Scribbles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] pointer-events-none">
                    <ScribbleCircle className="absolute inset-0 text-charcoal/5" />
                </div>
                <ScribbleUnderline className="absolute -bottom-6 left-0 w-full text-butter" />
                <ScribbleStar className="absolute -top-10 -right-10 w-14 h-14 text-butter/60" />
                <ScribbleStar className="absolute -bottom-2 -left-12 w-10 h-10 text-charcoal/20" />
            </div>

            {/* Subtitle / Signature */}
            <div className="flex flex-col items-center gap-6 mt-12">
                <motion.div
                    layoutId="roopa-signature"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-charcoal font-caveat text-3xl md:text-4xl -rotate-2 opacity-80"
                >
                    Written by Roopa Bhat
                </motion.div>
            </div>
        </motion.div>
    );
};

export default SplashScreen;
