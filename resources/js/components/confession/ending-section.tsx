import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { QrCode, LockKeyhole, Sparkles } from 'lucide-react';

interface Props {
    lang: Language;
}

export default function EndingSection({ lang }: Props) {
    const t = translations[lang];
    const [qrUrl, setQrUrl] = useState('');

    useEffect(() => {
        // Generate QR Code URL dynamically based on current host
        const secretUrl = `${window.location.origin}/heart-detect`;
        setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(secretUrl)}&color=ff69b4&bgcolor=000000`);
    }, []);
    
    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center bg-transparent font-sans overflow-hidden">
            {/* Soft Sparkle Background */}
            <div className="absolute inset-0 opacity-40 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-pink-300 to-transparent shadow-[0_0_15px_rgba(255,105,180,0.8)] animate-[shimmer_3s_infinite]" />
            </div>

            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="z-10 text-center flex flex-col items-center justify-center w-full"
            >
                <div className="flex flex-col items-center gap-10 w-full max-w-2xl px-6">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="h-[2px] bg-gradient-to-r from-transparent via-pink-400 to-transparent shadow-[0_0_20px_rgba(255,105,180,0.8)] w-full"
                    />
                    
                    <div className="space-y-6">
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-pink-300/50 text-xs tracking-[0.8em] uppercase font-bold"
                        >
                            {t.shutdown}
                        </motion.p>
                        
                        <motion.p 
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1.5, type: 'spring' }}
                            className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-rose-400 text-2xl font-serif italic tracking-[0.4em] uppercase drop-shadow-[0_0_15px_rgba(255,105,180,0.6)]"
                        >
                            {t.delivered}
                        </motion.p>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 3, duration: 1.5 }}
                        className="mt-14 flex flex-col items-center gap-8"
                    >
                        <div className="flex items-center gap-3 text-pink-300">
                            <Sparkles className="h-5 w-5 animate-pulse" />
                            <span className="text-xs font-bold tracking-[0.4em] uppercase">Secret Magic Unlocked</span>
                            <Sparkles className="h-5 w-5 animate-pulse" />
                        </div>
                        
                        {qrUrl && (
                            <div className="relative p-8 rounded-[2rem] bg-pink-950/20 border border-pink-400/30 backdrop-blur-xl shadow-[0_20px_50px_rgba(255,105,180,0.15)] group hover:border-pink-300/60 transition-all duration-700">
                                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 to-rose-500/10 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                                <img 
                                    src={qrUrl} 
                                    alt="Secret Sector QR Code" 
                                    className="w-52 h-52 rounded-2xl object-contain relative z-10 shadow-[0_0_20px_rgba(255,105,180,0.3)]"
                                />
                                {/* Cute Corner Accents */}
                                <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-pink-400/60 rounded-tl-[2rem] opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-x-2 -translate-y-2 shadow-[0_0_10px_rgba(255,105,180,0.4)]" />
                                <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-rose-400/60 rounded-br-[2rem] opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-2 translate-y-2 shadow-[0_0_10px_rgba(244,63,94,0.4)]" />
                            </div>
                        )}

                        <p className="text-[10px] text-pink-200/70 tracking-[0.4em] uppercase font-bold max-w-[280px] leading-relaxed">
                            {lang === 'en' ? 'Scan to enter our magical 3D dimension' : 'Pindai untuk memasuki dimensi 3D ajaib kita'}
                        </p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ delay: 5, duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="mt-16 text-[10px] text-pink-500/30 tracking-[0.6em] uppercase font-serif italic"
                    >
                        DynoLytaSaurus // Story Completed
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
}
