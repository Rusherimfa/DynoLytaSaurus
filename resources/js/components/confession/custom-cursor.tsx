import { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(cursorX, springConfig);
    const springY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            if (target.tagName === 'BUTTON' || target.closest('button') || target.tagName === 'A') {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleOver);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleOver);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 z-[100] pointer-events-none mix-blend-difference"
                style={{
                    x: springX,
                    y: springY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    animate={{
                        scale: isHovering ? 2.5 : 1,
                        backgroundColor: isHovering ? 'rgba(0, 243, 255, 0.4)' : 'rgba(0, 243, 255, 1)',
                    }}
                    className="h-4 w-4 rounded-full border border-cyan-400 shadow-[0_0_15px_rgba(0,243,255,0.8)]"
                />
                
                {/* Crosshair lines */}
                <motion.div 
                    animate={{ opacity: isHovering ? 1 : 0.3 }}
                    className="absolute top-1/2 left-1/2 h-[1px] w-8 -translate-x-1/2 -translate-y-1/2 bg-cyan-400/50" 
                />
                <motion.div 
                    animate={{ opacity: isHovering ? 1 : 0.3 }}
                    className="absolute top-1/2 left-1/2 h-8 w-[1px] -translate-x-1/2 -translate-y-1/2 bg-cyan-400/50" 
                />
            </motion.div>

            {/* Global Spotlight Effect */}
            <motion.div
                className="fixed top-0 left-0 z-[1] pointer-events-none h-[600px] w-[600px] rounded-full opacity-20"
                style={{
                    x: springX,
                    y: springY,
                    translateX: '-50%',
                    translateY: '-50%',
                    background: 'radial-gradient(circle, rgba(0, 243, 255, 0.15) 0%, transparent 70%)',
                }}
            />
        </>
    );
}
