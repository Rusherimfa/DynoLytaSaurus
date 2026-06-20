import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function SystemFailure({ lang, onComplete }: Props) {
    const t = translations[lang];
    const [glitch, setGlitch] = useState(false);
    const { play } = useAudio();
    
    useEffect(() => {
        const interval = setInterval(() => {
            setGlitch(true);
            play('glitch', 0.3);
            setTimeout(() => setGlitch(false), 200);
        }, 3000);
        const timeout = setTimeout(onComplete, 8000);
        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [onComplete]);

    return (
        <div className={`relative flex h-screen w-full flex-col items-center justify-center transition-colors duration-75 overflow-hidden ${glitch ? 'bg-pink-950/30' : 'bg-transparent'} font-sans`}>
            {/* Ambient Pink Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,105,180,0.1)_0%,transparent_70%)] animate-pulse" />
            </div>

            <motion.div 
                animate={glitch ? { x: [0, -5, 5, -5, 0], y: [0, 2, -2, 2, 0] } : {}}
                className="z-10 text-center relative"
            >
                <div className="mb-8 flex justify-center relative">
                    <div className="absolute inset-0 bg-pink-500/20 blur-2xl rounded-full" />
                    <Heart className={`h-20 w-20 ${glitch ? 'text-pink-400 fill-pink-400' : 'text-rose-400'} transition-colors drop-shadow-[0_0_20px_rgba(255,105,180,0.5)]`} />
                </div>
                <h2 className={`text-4xl font-serif italic text-white lg:text-6xl drop-shadow-lg relative ${glitch ? 'skew-x-6' : ''}`}>
                    {t.failure_title}
                    {glitch && (
                        <span className="absolute inset-0 text-pink-400 opacity-60 translate-x-1 -z-10 blur-[1px]">{t.failure_title}</span>
                    )}
                </h2>
                <div className="mt-10 space-y-6">
                    <motion.p 
                        animate={glitch ? { opacity: [1, 0.5, 1] } : {}}
                        className="text-pink-400 uppercase font-bold tracking-[0.3em] text-xs bg-pink-500/10 inline-block px-4 py-1.5 rounded-full border border-pink-500/30"
                    >
                        {t.failure_msg1}
                    </motion.p>
                    <p className="text-pink-200/60 uppercase tracking-widest text-xs font-mono">{t.failure_msg2}</p>
                    <div className="pt-6 relative">
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[1px] bg-gradient-to-r from-transparent via-pink-400/50 to-transparent" />
                        <p className="text-white/90 italic text-xl lg:text-3xl font-serif drop-shadow-md">"{t.failure_msg3}"</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
