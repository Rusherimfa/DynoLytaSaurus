import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function LoadingScreen({ lang, onComplete }: Props) {
    const [progress, setProgress] = useState(0);
    const t = translations[lang];
    const [text, setText] = useState(t.loading);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((oldProgress) => {
                if (oldProgress === 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 1000);
                    return 100;
                }
                const diff = Math.random() * 15;
                return Math.min(oldProgress + diff, 100);
            });
        }, 150);

        const textSequence = [
            t.loading,
            t.scanning,
            t.detected,
            t.bypass,
            t.accessible
        ];

        let textIdx = 0;
        const textTimer = setInterval(() => {
            textIdx++;
            if (textIdx < textSequence.length) {
                setText(textSequence[textIdx]);
            } else {
                clearInterval(textTimer);
            }
        }, 800);

        return () => {
            clearInterval(timer);
            clearInterval(textTimer);
        };
    }, [lang, t]);

    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black font-sans overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,105,180,0.15)_0%,transparent_60%)]" />
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-72 relative z-10"
            >
                <div className="mb-4 flex justify-between text-xs font-bold tracking-widest text-pink-300 uppercase">
                    <span>{text}</span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 w-full bg-pink-950/40 overflow-hidden rounded-full border border-pink-500/20">
                    <motion.div 
                        className="h-full bg-gradient-to-r from-pink-500 to-rose-300 shadow-[0_0_15px_rgba(255,105,180,0.8)] relative"
                        style={{ width: `${progress}%` }}
                    >
                        <div className="absolute right-0 top-0 h-full w-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
