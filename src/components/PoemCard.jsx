import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Heart, Share2, RefreshCw } from 'lucide-react';
import { ScribbleUnderline } from './Scribbles';

const PoemCard = ({ poem }) => {
    const [showMeaning, setShowMeaning] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    // Scroll Animation Setup
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Transform Logic: "Bloom" effect

    // Left Column (Title): 
    // X: Moves from Center (150) -> (100) (left of 150) to Left (0)
    // Y: Moves from Top (-280) -> (-180) (even lower start) to Normal (0) 
    const leftX = useTransform(scrollYProgress, [0, 0.8], [100, 0]);
    const leftY = useTransform(scrollYProgress, [0, 0.8], [-180, 0]);
    const leftOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 1]);
    const titleScale = useTransform(scrollYProgress, [0, 0.8], [1.2, 1]);

    // Right Column (Card Stack): 
    // X: Moves from Slightly Left (-50) to Center/Right (0) - Starts much more to the right now
    const rightX = useTransform(scrollYProgress, [0, 0.8], [-50, 0]);
    const rightY = useTransform(scrollYProgress, [0, 0.8], [0, 0]);
    const rightRotate = useTransform(scrollYProgress, [0, 0.8], [6, 0]);
    const cardScale = useTransform(scrollYProgress, [0, 0.8], [1.1, 1]);

    return (
        <div ref={containerRef} className="w-full relative h-[250vh]"> {/* Tall container for scroll space */}

            <div className="sticky top-0 w-full h-screen flex flex-col justify-center overflow-hidden">
                <div className="w-full max-w-7xl mx-auto p-4 flex flex-col md:flex-row gap-8 md:gap-20 items-center justify-center relative">

                    {/* LEFT COLUMN: TITLE & META */}
                    <motion.div
                        style={{ x: leftX, y: leftY, scale: titleScale, zIndex: 40 }} // Higher Z
                        className="flex-1 w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left relative pointer-events-none md:pointer-events-auto"
                    >
                        <div className="relative">
                            <span className="font-patrick text-charcoal/50 tracking-widest text-sm uppercase mb-6 block">
                                From the Collection
                            </span>

                            <div className="mb-8 relative inline-block">
                                <h2 className="text-6xl md:text-8xl font-gloria text-charcoal leading-tight bg-white/40 backdrop-blur-md rounded-xl px-4 py-2 shadow-sm border border-white/50">
                                    {poem.title.split(' (')[0]}
                                </h2>
                                {/* English Title Subtitle */}
                                <span className="block font-caveat text-4xl text-charcoal/60 mt-2 px-2">
                                    {poem.title.includes('(') ? `(${poem.title.split('(')[1]}` : ''}
                                </span>
                                <ScribbleUnderline className="absolute -bottom-4 left-0 w-full text-butter/60" />
                            </div>
                        </div>

                        {/* Controls */}
                        <motion.div style={{ opacity: leftOpacity }} className="flex gap-6 mt-8 justify-center md:justify-start pointer-events-auto">
                            <button
                                onClick={() => setIsLiked(!isLiked)}
                                className="group flex items-center gap-3 font-patrick text-xl text-charcoal/70 hover:text-charcoal transition-colors"
                            >
                                <div className="relative">
                                    <Heart
                                        className={`transition-all duration-300 ${isLiked ? 'fill-red-500 text-red-500' : 'text-charcoal'}`}
                                        size={24}
                                    />
                                    <span className="absolute inset-0 border-2 border-charcoal/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300 w-full h-full -m-1 p-3 wobbly-box" />
                                </div>
                                <span>Like</span>
                            </button>
                            <button className="flex items-center gap-3 font-patrick text-xl text-charcoal/70 hover:text-charcoal transition-colors">
                                <Share2 size={24} />
                                <span>Share</span>
                            </button>
                        </motion.div>
                    </motion.div>


                    {/* RIGHT COLUMN: CARD STACK */}
                    <motion.div
                        style={{ x: rightX, y: rightY, scale: cardScale, rotate: rightRotate, zIndex: 10 }}
                        className="flex-1 w-full md:w-1/2 flex items-center justify-center relative perspective-1000"
                    >
                        <div className="relative w-full max-w-lg" style={{ height: '70vh' }}> {/* Increased Max Width to LG and Height */}

                            {/* Background Cards (The Stack) */}
                            {/* Card 3 (Bottom) */}
                            <motion.div
                                className="absolute inset-0 bg-paper border-2 border-charcoal/5 shadow-md rounded-sm"
                                style={{ rotate: -3, scale: 0.95, x: -10, y: 10 }}
                            />
                            {/* Card 2 (Middle) */}
                            <motion.div
                                className="absolute inset-0 bg-paper border-2 border-charcoal/10 shadow-lg rounded-sm"
                                style={{ rotate: 2, scale: 0.98, x: 5, y: 5 }}
                            />

                            {/* Main Active Card (Top) */}
                            <motion.div
                                className="relative w-full h-full bg-paper shadow-2xl border-4 border-white p-8 md:p-10 flex flex-col" // More padding
                                transition={{ type: "spring", stiffness: 100 }}
                            >
                                {/* Wrapper for Toggle Tilt */}
                                <motion.div
                                    className="w-full h-full flex flex-col"
                                    animate={{ rotate: showMeaning ? 2 : 0 }}
                                    transition={{ type: "spring", stiffness: 100 }}
                                >
                                    {/* Paper Texture */}
                                    <div className="absolute inset-0 bg-paper opacity-50 mix-blend-multiply pointer-events-none" />

                                    {/* Tape */}
                                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-28 h-8 bg-white/40 backdrop-blur-sm -rotate-2 shadow-sm border-l border-r border-white/50 z-20" />

                                    {/* POEM TEXT CONTENT (Scrollable) */}
                                    <div className="relative z-10 flex-1 w-full overflow-y-auto custom-scrollbar flex flex-col items-center justify-start text-center py-4 px-2">
                                        <AnimatePresence mode="wait">
                                            {!showMeaning ? (
                                                <motion.div
                                                    key="kannada"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="font-malige text-2xl md:text-3xl leading-loose text-charcoal whitespace-pre-line w-full"
                                                >
                                                    {poem.kannada}
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key="english"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="font-caveat text-xl md:text-2xl leading-loose text-indigo-900/80 whitespace-pre-line w-full"
                                                >
                                                    {poem.english}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Small Translate Button */}
                                    <div className="relative z-20 mt-4 flex justify-center pt-2 border-t border-charcoal/5">
                                        <button
                                            onClick={() => setShowMeaning(!showMeaning)}
                                            className="flex items-center gap-2 text-xs font-patrick uppercase tracking-widest text-charcoal/40 hover:text-butter transition-colors"
                                        >
                                            <RefreshCw size={12} className={showMeaning ? "text-butter animate-spin-slow" : ""} />
                                            {showMeaning ? 'Back to Original' : 'Translate'}
                                        </button>
                                    </div>

                                    {/* Fig Label */}
                                    <span className="font-caveat text-lg text-charcoal/20 absolute bottom-4 right-4 pointer-events-none">
                                        Fig. {poem.id + 1}
                                    </span>
                                </motion.div>

                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </div>
    );
};

export default PoemCard;
