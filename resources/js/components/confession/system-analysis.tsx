import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Activity } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function SystemAnalysis({ lang, onComplete }: Props) {
    const [messages, setMessages] = useState<string[]>([]);
    const [resonance, setResonance] = useState(0);
    const t = translations[lang];
    const { play } = useAudio();

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            if (i < t.analysis_seq.length) {
                setMessages(prev => [...prev, t.analysis_seq[i]]);
                play('beep', 0.2);
                i++;
            } else {
                clearInterval(interval);
                setTimeout(onComplete, 2000);
            }
        }, 1200);

        const resInterval = setInterval(() => {
            setResonance(prev => {
                if (prev >= 99.9) return 99.9;
                return prev + Math.random() * 5;
            });
        }, 200);

        return () => {
            clearInterval(interval);
            clearInterval(resInterval);
        };
    }, [lang, t]);

    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center bg-transparent font-sans">
            <div className="z-10 w-full max-w-4xl px-6 grid md:grid-cols-2 gap-12">
                <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-pink-500/20 shadow-[0_0_50px_rgba(255,105,180,0.1)]">
                    <div className="mb-8 flex items-center gap-4 border-b border-pink-500/20 pb-4">
                        <Activity className="h-6 w-6 text-pink-400" />
                        <div>
                            <h2 className="text-sm font-bold text-pink-300 uppercase tracking-widest">{t.analysis}</h2>
                            <p className="text-[10px] text-pink-200/50 tracking-widest uppercase">{t.sub_analysis}</p>
                        </div>
                    </div>

                    <div className="space-y-5 min-h-[300px]">
                        <AnimatePresence>
                            {messages.map((msg, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-start gap-3"
                                >
                                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-pink-400 shadow-[0_0_10px_rgba(255,105,180,0.8)]" />
                                    <span className={idx === messages.length - 1 ? 'text-pink-300 font-bold tracking-wide' : 'text-pink-100/70 tracking-wide'}>
                                        {msg}
                                    </span>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="flex flex-col justify-center items-center p-8 rounded-3xl border border-pink-500/20 bg-pink-950/20 backdrop-blur-xl shadow-[0_0_50px_rgba(255,20,147,0.1)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,105,180,0.1)_0%,transparent_70%)]" />
                    
                    <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }}>
                        <Activity className="h-16 w-16 text-pink-400 mb-6 drop-shadow-[0_0_15px_rgba(255,105,180,0.5)]" />
                    </motion.div>
                    
                    <h3 className="text-xs font-bold tracking-[0.4em] text-pink-300 mb-2 uppercase z-10">{t.connection_meter}</h3>
                    <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-400 tracking-tighter mb-6 z-10 drop-shadow-[0_0_20px_rgba(255,105,180,0.3)]">
                        {resonance.toFixed(1)}%
                    </div>
                    <div className="w-full h-3 bg-pink-950/50 rounded-full overflow-hidden border border-pink-500/20 z-10">
                        <motion.div 
                            className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-pink-300 relative"
                            style={{ width: `${resonance}%` }}
                        >
                            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.5),transparent)] animate-[shimmer_2s_infinite]" />
                        </motion.div>
                    </div>
                    <div className="mt-6 flex gap-2 z-10">
                        {[...Array(12)].map((_, i) => (
                            <motion.div 
                                key={i}
                                animate={{ height: [12, 24, 12] }}
                                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
                                className="w-1.5 rounded-full bg-pink-400/40"
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
