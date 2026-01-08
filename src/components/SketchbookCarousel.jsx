import React from 'react';
import { motion } from 'framer-motion';

const SketchbookCarousel = ({ poems, onSelect }) => {
    return (
        <div className="w-full py-16 overflow-x-hidden relative">
            {/* Background Shelf Line */}
            <div className="absolute bottom-16 left-0 w-full h-1 bg-charcoal/10" />

            <div className="container mx-auto px-6 overflow-x-auto no-scrollbar scroll-smooth">
                <h3 className="text-xl font-patrick mb-8 text-charcoal/50 uppercase tracking-widest text-center">
                    From the Library
                </h3>

                <div className="flex justify-center gap-8 md:gap-12 min-w-max pb-12 px-12">
                    {poems.map((poem, index) => (
                        <motion.div
                            key={poem.id}
                            className="w-40 h-60 md:w-48 md:h-72 cursor-pointer relative group perspective-1000"
                            whileHover={{ y: -20, rotateX: 5 }}
                            onClick={() => onSelect(poem.id)}
                        >
                            {/* Book Cover */}
                            <div className="absolute inset-0 bg-paper shadow-2xl border-l-[6px] border-l-charcoal/20 border-r border-t border-b border-charcoal/10 rounded-r-md flex flex-col items-center justify-between p-4 transition-transform duration-300 origin-bottom group-hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)]">

                                {/* Top: Title */}
                                <div className="w-full text-center border-b border-charcoal/10 pb-2">
                                    <span className="font-gloria text-lg leading-tight block text-charcoal">
                                        {poem.title}
                                    </span>
                                </div>

                                {/* Middle: Icon */}
                                <div className="text-4xl opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500">
                                    {/* Doodles based on index */}
                                    {index % 3 === 0 ? '🌿' : index % 3 === 1 ? '☀️' : '✨'}
                                </div>

                                {/* Bottom: Author */}
                                <div className="w-full text-center pt-2">
                                    <span className="font-patrick text-xs text-charcoal/40">Roopa Bhat</span>
                                </div>
                            </div>

                            {/* Book Spine (Visual fake 3D) */}
                            <div className="absolute top-1 bottom-1 left-1 w-2 bg-charcoal/10 blur-[1px] rounded-l-sm" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SketchbookCarousel;
