import { Head } from '@inertiajs/react';
import { useState } from 'react';
import HandInteraction from '../components/confession/hand-interaction';
import CustomCursor from '../components/confession/custom-cursor';
import { Languages, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeartDetect() {
    const [lang, setLang] = useState<'en' | 'id'>('id');
    const [isComplete, setIsComplete] = useState(false);

    return (
        <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 cursor-none overflow-hidden">
            <CustomCursor />
            <Head title="Heart Detection | Sensory Input" />

            <div className="fixed top-6 left-6 z-[60] flex items-center gap-4">
                <button 
                    onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-mono tracking-widest text-white/50 hover:text-white hover:border-white/30 backdrop-blur-md transition-all uppercase"
                >
                    <Languages className="h-3 w-3" />
                    {lang === 'en' ? 'Bahasa Indonesia' : 'English Mode'}
                </button>
            </div>

            <AnimatePresence mode="wait">
                {!isComplete ? (
                    <motion.div key="interaction" exit={{ opacity: 0 }}>
                        <HandInteraction 
                            lang={lang} 
                            onComplete={() => setIsComplete(true)} 
                        />
                    </motion.div>
                ) : (
                    <motion.div 
                        key="success"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex h-screen w-full flex-col items-center justify-center bg-black font-mono p-8"
                    >
                        <motion.div 
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mb-8 p-6 rounded-full bg-cyan-500/20 border border-cyan-500/50"
                        >
                            <CheckCircle2 className="h-24 w-24 text-cyan-400" />
                        </motion.div>
                        <h2 className="text-2xl tracking-[0.5em] text-white uppercase text-center mb-4">Neural Link Established</h2>
                        <p className="text-xs tracking-[0.3em] text-cyan-500/60 uppercase text-center max-w-md">
                            Sensory data synchronized. In a real flow, this would transition to the Final Confession.
                        </p>
                        <button 
                            onClick={() => setIsComplete(false)}
                            className="mt-12 text-[10px] tracking-[0.5em] text-gray-500 hover:text-white uppercase transition-colors"
                        >
                            [ RECALIBRATE SYSTEM ]
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
