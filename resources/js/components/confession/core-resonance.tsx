import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ChevronRight } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useState, useEffect } from 'react';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function CoreResonance({ lang, onComplete }: Props) {
    const t = translations[lang];
    const [visibleCount, setVisibleCount] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setVisibleCount(prev => {
                if (prev >= t.reasons.length) {
                    clearInterval(timer);
                    return prev;
                }
                return prev + 1;
            });
        }, 1500);
        return () => clearInterval(timer);
    }, [t.reasons.length]);

    return (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-black overflow-hidden px-6 py-24">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-1/2 left-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/5 blur-[120px]" />
            </div>

            <div className="z-10 text-center mb-16">
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 3 }}
                    className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-pink-500/50 bg-pink-500/10 shadow-[0_0_30px_rgba(236,72,153,0.3)]"
                >
                    <Heart className="h-10 w-10 text-pink-500 fill-pink-500/20" />
                </motion.div>
                <h2 className="text-sm font-bold tracking-[0.5em] text-pink-400 uppercase">{t.reasons_title}</h2>
            </div>

            <div className="relative z-10 w-full max-w-4xl min-h-[400px]">
                <div className="flex flex-wrap justify-center gap-6">
                    <AnimatePresence>
                        {t.reasons.slice(0, visibleCount).map((reason, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                className="group relative flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-xl transition-all hover:border-pink-500/50 hover:bg-pink-500/5"
                            >
                                <Sparkles className="h-4 w-4 text-pink-400" />
                                <span className="text-sm font-light tracking-widest text-white uppercase">{reason}</span>
                                <div className="absolute inset-0 rounded-full bg-pink-500/0 transition-all duration-500 group-hover:bg-pink-500/5" />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {visibleCount >= t.reasons.length && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-20 z-10"
                >
                    <button 
                        onClick={onComplete}
                        className="flex items-center gap-3 text-[10px] tracking-[0.5em] text-gray-500 hover:text-white transition-all uppercase"
                    >
                        Access Deep Archive <ChevronRight className="h-4 w-4" />
                    </button>
                </motion.div>
            )}
        </div>
    );
}
