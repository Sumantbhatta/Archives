import React from 'react';
import { motion } from 'framer-motion';

const ScribbleCircle = ({ className }) => (
    <motion.svg
        className={className}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
    >
        <path
            d="M10,50 C10,20 40,10 50,10 C80,10 90,40 90,50 C90,80 60,90 50,90 C20,90 10,60 10,50 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 2"
            strokeLinecap="round"
            style={{ filter: "url(#wobble)" }}
        />
        <defs>
            <filter id="wobble">
                <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
            </filter>
        </defs>
    </motion.svg>
);

const ScribbleUnderline = ({ className }) => (
    <motion.svg
        className={className}
        viewBox="0 0 200 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
    >
        <path
            d="M5,10 Q50,15 100,5 T195,10"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
        />
    </motion.svg>
);

const ScribbleStar = ({ className }) => (
    <motion.svg
        className={className}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
    >
        <path
            d="M25,2 L28,18 L44,18 L31,28 L36,44 L25,34 L14,44 L19,28 L6,18 L22,18 Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
        />
    </motion.svg>
);

const DoodleFlower = ({ className }) => (
    <motion.svg
        className={className}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
    >
        <path
            d="M50 50 Q 50 20 70 30 Q 80 50 50 50 Q 80 50 70 70 Q 50 80 50 50 Q 50 80 30 70 Q 20 50 50 50 Q 20 50 30 30 Q 50 20 50 50"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="rgba(252, 211, 77, 0.2)"
        />
        <path
            d="M50 50 L 50 90"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
        />
        <path
            d="M50 80 Q 70 70 60 60"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </motion.svg>
);


const DoodleSun = ({ className }) => (
    <motion.svg
        className={className}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        initial={{ rotate: 0, opacity: 0 }}
        animate={{ rotate: 180, opacity: 1 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
    >
        <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
        <path d="M50 20 L 50 10 M 50 80 L 50 90 M 20 50 L 10 50 M 80 50 L 90 50 M 28 28 L 22 22 M 72 72 L 78 78 M 28 72 L 22 78 M 72 28 L 78 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </motion.svg>
);

export { ScribbleCircle, ScribbleUnderline, ScribbleStar, DoodleFlower, DoodleSun };
