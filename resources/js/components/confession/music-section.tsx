import { motion } from 'framer-motion';
import { Music } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function MusicSection({ lang, onComplete }: Props) {
    const t = translations[lang];
    
    return (
        <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-transparent px-6 font-sans">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,105,180,0.05)_0%,transparent_60%)] pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                className="z-10 w-full max-w-md relative"
            >
                <div className="absolute -top-20 -left-20 w-40 h-40 bg-pink-500/10 blur-[60px] rounded-full pointer-events-none" />
                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-rose-500/10 blur-[60px] rounded-full pointer-events-none" />

                <div className="mb-14 text-center">
                    <motion.div
                        animate={{ y: [-5, 5, -5] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <Music className="mx-auto mb-6 h-12 w-12 text-pink-400 drop-shadow-[0_0_15px_rgba(255,105,180,0.5)]" />
                    </motion.div>
                    <h2 className="text-4xl font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-pink-400 drop-shadow-sm">{t.playlist_title}</h2>
                    <p className="mt-4 text-xs font-bold tracking-[0.4em] text-pink-300/60 uppercase">{t.playlist_sub}</p>
                </div>

                <div className="relative overflow-hidden rounded-[2.5rem] border border-pink-400/20 bg-pink-950/20 p-10 backdrop-blur-xl shadow-[0_20px_50px_rgba(255,105,180,0.15)] group hover:border-pink-400/40 transition-colors">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
                    
                    <div className="flex items-center gap-8 relative z-10">
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
                            className="relative flex h-28 w-28 flex-none items-center justify-center rounded-full bg-gradient-to-tr from-pink-300 via-rose-400 to-pink-500 p-[3px] shadow-[0_0_30px_rgba(255,105,180,0.4)]"
                        >
                            <div className="h-full w-full rounded-full bg-black/80 backdrop-blur-sm flex items-center justify-center overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                                <div className="h-4 w-4 rounded-full bg-pink-100/30 border border-pink-200/50 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
                            </div>
                        </motion.div>

                        <div className="flex-1 overflow-hidden">
                            <h3 className="truncate text-2xl font-bold text-white mb-2 tracking-wide">Our Melody</h3>
                            <p className="text-sm text-pink-300 font-light italic">{lang === 'en' ? "The feeling I can't describe" : "Perasaan yang tak terlukiskan"}</p>
                        </div>
                    </div>

                    <div className="mt-12 space-y-3 relative z-10">
                        <div className="flex justify-between text-[10px] font-mono text-pink-200/50">
                            <span>01:43</span>
                            <span>04:20</span>
                        </div>
                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                                animate={{ width: ['20%', '60%', '40%', '90%'] }}
                                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                                className="h-full bg-gradient-to-r from-pink-500 to-rose-300 shadow-[0_0_15px_rgba(255,105,180,0.8)] relative"
                            >
                                <div className="absolute top-0 right-0 h-full w-2 bg-white rounded-full shadow-[0_0_10px_white]" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-20 flex justify-center"
                >
                    <button 
                        onClick={onComplete}
                        className="px-8 py-3 rounded-full text-xs font-bold tracking-[0.4em] text-pink-300 hover:text-pink-100 hover:bg-pink-500/10 border border-transparent hover:border-pink-500/30 transition-all uppercase"
                    >
                        {lang === 'en' ? 'Continue Story' : 'Lanjut Cerita'}
                    </button>
                </motion.div>
            </motion.div>
        </div>
    );
}
