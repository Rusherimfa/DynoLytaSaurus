import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Database, ChevronRight } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function MemoryFragments({ lang, onComplete }: Props) {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const t = translations[lang];
    const { play } = useAudio();

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-transparent p-8 lg:p-24 font-sans">
            <div className="mb-16 text-center">
                <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-xs tracking-[0.5em] text-pink-400 uppercase font-bold"
                >
                    {t.memories_span}
                </motion.span>
                <h2 className="mt-4 text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 tracking-wider drop-shadow-[0_0_15px_rgba(255,105,180,0.5)]">{t.memories_title}</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 z-10 relative">
                {t.fragments.map((frag, idx) => (
                    <motion.div
                        key={frag.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.15, type: 'spring', stiffness: 100 }}
                        whileHover={{ y: -10, scale: 1.03 }}
                        onClick={() => {
                            setSelectedId(frag.id);
                            play('click');
                        }}
                        className="group cursor-pointer relative overflow-hidden rounded-3xl border border-pink-300/30 bg-white/10 p-8 backdrop-blur-md transition-all hover:border-pink-400/60 hover:bg-white/20 shadow-[0_10px_30px_rgba(255,105,180,0.1)] hover:shadow-[0_15px_40px_rgba(255,105,180,0.3)]"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <Sparkles className="h-5 w-5 text-pink-300 group-hover:text-pink-400 transition-colors" />
                            <span className="text-[10px] text-pink-200/60 tracking-widest font-mono">MEMORY #{frag.id}</span>
                        </div>
                        <h3 className="text-lg font-bold tracking-wider text-white mb-2">{frag.title}</h3>
                        <p className="text-sm text-pink-100/70 line-clamp-2 italic font-light">A beautiful moment remembered...</p>
                        <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-pink-400 to-rose-400 transition-all duration-500 group-hover:w-full" />
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedId !== null && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-6 backdrop-blur-2xl"
                    >
                        <motion.div 
                            initial={{ scale: 0.8, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-lg rounded-3xl border border-pink-400/30 bg-pink-950/40 p-10 shadow-[0_0_80px_rgba(255,105,180,0.3)] overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/20 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/3" />
                            
                            <button 
                                onClick={() => setSelectedId(null)}
                                className="absolute top-6 right-6 text-pink-300 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"
                            >
                                <ChevronRight className="rotate-90 h-5 w-5" />
                            </button>
                            <div className="mb-8 flex items-center gap-3">
                                <Sparkles className="h-6 w-6 text-pink-400" />
                                <span className="text-xs font-bold tracking-widest text-pink-300 uppercase">PRECIOUS MEMORY</span>
                            </div>
                            <h3 className="mb-6 text-3xl font-serif italic text-white drop-shadow-md">
                                {t.fragments.find(f => f.id === selectedId)?.title}
                            </h3>
                            <p className="text-xl leading-relaxed text-pink-50 font-light drop-shadow-sm">
                                "{t.fragments.find(f => f.id === selectedId)?.content}"
                            </p>
                            <div className="mt-12 flex justify-end">
                                <button 
                                    onClick={() => setSelectedId(null)}
                                    className="text-xs font-bold tracking-widest text-pink-400 uppercase hover:text-pink-300 transition-colors px-6 py-2 rounded-full border border-pink-400/50 hover:bg-pink-500/10"
                                >
                                    {lang === 'en' ? 'Close Memory' : 'Tutup Kenangan'}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                className="mt-24 flex justify-center relative z-10"
            >
                <button 
                    onClick={() => {
                        play('click');
                        onComplete();
                    }}
                    className="flex items-center gap-3 text-sm tracking-[0.3em] text-pink-300/60 hover:text-pink-200 transition-colors uppercase font-bold px-8 py-3 rounded-full hover:bg-pink-500/10 border border-transparent hover:border-pink-500/30"
                >
                    {lang === 'en' ? 'Continue Journey' : 'Lanjut Perjalanan'} <ChevronRight className="h-5 w-5" />
                </button>
            </motion.div>
        </div>
    );
}
