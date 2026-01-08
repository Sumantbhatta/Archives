import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const pathRef = useRef(null);
    const pointsRef = useRef([]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            // Add point
            pointsRef.current.push({ x: e.clientX, y: e.clientY, time: Date.now() });

            // Move cursor head
            if (cursorRef.current) {
                cursorRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) rotate(-45deg)`;
            }
        };

        const animate = () => {
            const now = Date.now();

            // Remove points older than 600ms (Vanishing trail duration)
            pointsRef.current = pointsRef.current.filter(p => now - p.time < 600);

            if (pathRef.current) {
                if (pointsRef.current.length > 1) {
                    // Create path data: Simple lines for a "sketchy" look
                    let d = `M ${pointsRef.current[0].x} ${pointsRef.current[0].y}`;
                    for (let i = 1; i < pointsRef.current.length; i++) {
                        d += ` L ${pointsRef.current[i].x} ${pointsRef.current[i].y}`;
                    }
                    pathRef.current.setAttribute('d', d);
                } else {
                    pathRef.current.setAttribute('d', '');
                }
            }

            requestAnimationFrame(animate);
        };

        window.addEventListener('mousemove', handleMouseMove);
        const rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden mix-blend-multiply">
            {/* The Trail */}
            <svg className="absolute inset-0 w-full h-full">
                <path
                    ref={pathRef}
                    fill="none"
                    stroke="#2D2D2D" // Charcoal
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-60"
                />
            </svg>

            {/* The Head (Vintage Ink Nib) */}
            {/* Offset to align tip with mouse coordinate. 
                Tip is at (0,0) of the SVG logic roughly, visual center is adjusted. 
                Rotated -45deg in JS.
            */}
            <div
                ref={cursorRef}
                className="absolute top-0 left-0 w-6 h-6 -ml-3 -mt-3 text-charcoal opacity-90 transition-transform duration-75 ease-out"
                style={{ willChange: 'transform' }}
            >
                <svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
                    {/* Fountain Pen Nib Shape */}
                    <path d="M12 2 C12 2 5 12 5 17 C5 20 7 22 7 22 L12 19 L17 22 C17 22 19 20 19 17 C19 12 12 2 12 2 Z" />
                    <path d="M12 2 L12 15" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                    {/* Ink Hole */}
                    <circle cx="12" cy="14" r="1.5" fill="rgba(255,255,255,0.5)" />
                </svg>
            </div>
        </div>
    );
};

export default CustomCursor;
