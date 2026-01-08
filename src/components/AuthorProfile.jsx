import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { ScribbleUnderline } from './Scribbles';

const AuthorProfile = ({ onClose }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-sm"
            onClick={onClose} // Close on backdrop click
        >
            {/* Modal Content - The "Page" */}
            <motion.div
                initial={{ scale: 0.9, rotate: -2, y: 50 }}
                animate={{ scale: 1, rotate: 0, y: 0 }}
                exit={{ scale: 0.9, rotate: 2, y: 50 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking content
                className="w-full max-w-4xl bg-[#FDFBF7] relative rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row relative"
                style={{
                    backgroundImage: 'radial-gradient(#E5E5E5 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center text-charcoal/40 hover:text-charcoal transition-colors rounded-full hover:bg-black/5"
                >
                    <X size={24} />
                </button>

                {/* Left Column: The Portrait */}
                <div className="w-full md:w-2/5 relative h-64 md:h-auto bg-[#F0EEE9] overflow-hidden">
                    {/* The Image with "Printed" Effect */}
                    <div className="absolute inset-0 p-8 flex items-center justify-center">
                        <div className="relative w-full h-full grayscale-[20%] contrast-[1.05] sepia-[10%] brightness-110">
                            <img
                                src="/roopa.png"
                                alt="Roopa Bhat"
                                className="w-full h-full object-cover object-top mix-blend-multiply opacity-90 rounded-sm"
                            />
                            {/* Paper Texture Overlay for "Printed" feel */}
                            <div className="absolute inset-0 bg-paper opacity-30 mix-blend-multiply pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Right Column: Bio */}
                <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center text-left">
                    <div className="mb-6 relative inline-block">
                        <h2 className="font-tunga text-5xl text-charcoal/90 leading-normal">ರೂಪಾ ಭಟ್ಟ</h2>
                        <span className="block font-patrick text-xl text-charcoal/50">Roopa Bhat</span>
                        <ScribbleUnderline className="absolute -bottom-4 left-0 w-full text-butter/60" />
                    </div>

                    <div className="space-y-6 font-tunga text-xl text-charcoal/80 leading-relaxed max-w-md">
                        <p>
                            ಶಬ್ದಗಳಿಗಿಂತ ಮೌನವೇ ಹೆಚ್ಚು ಮಾತನಾಡುವಾಗ, ಕವಿತೆ ಹುಟ್ಟುತ್ತದೆ.
                            ನನ್ನ ಈ ಪುಟ್ಟ ಪ್ರಪಂಚಕ್ಕೆ ನಿಮಗೆ ಸ್ವಾಗತ.
                        </p>
                        <p className="font-patrick text-lg opacity-70">
                            "When silence speaks louder than words, poetry is born. Welcome to my little world of thoughts and scribbles."
                        </p>
                    </div>

                    <div className="mt-12 flex gap-4 text-charcoal/40 font-patrick text-sm tracking-widest uppercase">
                        <span>Poet</span>
                        <span>•</span>
                        <span>Dreamer</span>
                        <span>•</span>
                        <span>Mother</span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default AuthorProfile;
