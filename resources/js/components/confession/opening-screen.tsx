import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onEnter: () => void;
}

export default function OpeningScreen({ lang, onEnter }: Props) {
    const t = translations[lang];
    const { play } = useAudio();
    
    const handleEnter = () => {
        play('click');
        onEnter();
    };
    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-pink-950 via-rose-950 to-black px-4">
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 h-full w-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,105,180,0.15)_0%,transparent_60%)]" />
                <div className="absolute bottom-0 right-0 h-full w-full bg-[radial-gradient(circle_at_80%_80%,rgba(255,20,147,0.1)_0%,transparent_50%)]" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="z-10 text-center relative"
            >
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-32 bg-pink-500/20 blur-[50px] rounded-full" />
                <motion.h1 
                    className="mb-4 text-5xl font-extrabold tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-pink-400 lg:text-7xl drop-shadow-[0_0_20px_rgba(255,105,180,0.5)] font-serif italic"
                >
                    {t.title}
                </motion.h1>
                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.8 }}
                    transition={{ delay: 1.5, duration: 1 }}
                    className="text-sm tracking-[0.3em] text-pink-300 uppercase font-medium"
                >
                    {t.subtitle}
                </motion.p>
            </motion.div>

            <motion.button
                onClick={handleEnter}
                onMouseEnter={() => play('beep', 0.2)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255,105,180,0.6)' }}
                whileTap={{ scale: 0.95 }}
                transition={{ delay: 2.5, duration: 0.5 }}
                className="group relative mt-16 flex items-center gap-3 overflow-hidden rounded-full border border-pink-400/50 bg-pink-500/10 px-10 py-4 text-sm font-bold tracking-widest text-pink-200 backdrop-blur-md transition-all hover:bg-pink-500/20 hover:border-pink-300"
            >
                <span className="absolute inset-0 bg-gradient-to-r from-pink-500/0 via-pink-500/20 to-pink-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <span className="relative z-10 uppercase">{t.enter}</span>
                <ChevronRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
        </div>
    );
}
