import { Head } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Wifi, Languages } from 'lucide-react';

import { Language } from '../types/confession';
import { translations } from '../data/confession-translations';

// Components
import LoadingScreen from '../components/confession/loading-screen';
import OpeningScreen from '../components/confession/opening-screen';
import SystemAnalysis from '../components/confession/system-analysis';
// import CoreResonance from '../components/confession/core-resonance';
import MemoryFragments from '../components/confession/memory-fragments';
import MusicSection from '../components/confession/music-section';
import SystemFailure from '../components/confession/system-failure';
import SincerityScan from '../components/confession/sincerity-scan';
import HandInteraction from '../components/confession/hand-interaction';
import FinalConfession from '../components/confession/final-confession';
import EndingSection from '../components/confession/ending-section';
import { useAudio } from '../hooks/use-audio';
import CustomCursor from '../components/confession/custom-cursor';
import FallingPetals from '../components/confession/falling-petals';

type Stage = 'loading' | 'opening' | 'analysis' | 'memories' | 'music' | 'failure' | 'sincerity' | 'confession' | 'ending';

export default function Welcome() {
    const [lang, setLang] = useState<Language>('en');
    const [stage, setStage] = useState<Stage>('loading');
    const [soundEnabled, setSoundEnabled] = useState(false);
    const { play, stop } = useAudio();

    useEffect(() => {
        if (soundEnabled && stage !== 'loading' && stage !== 'ending') {
            play('ambient', 0.1, true);
        } else {
            stop('ambient');
        }
    }, [soundEnabled, stage, play, stop]);

    useEffect(() => {
        const isScrollLocked = stage === 'loading' || stage === 'opening';
        document.body.style.overflow = isScrollLocked ? 'hidden' : 'auto';
    }, [stage]);

    const t = translations[lang];

    return (
        <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 cursor-none">
            <CustomCursor />
            <FallingPetals />
            <Head title={`DynoLytaSaurus | ${t.subtitle}`} />
            
            {/* Top Navigation / UI Overlay */}
            <div className="fixed top-6 left-6 z-[60] flex items-center gap-4">
                <button 
                    onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-mono tracking-widest text-white/50 hover:text-white hover:border-white/30 backdrop-blur-md transition-all uppercase"
                >
                    <Languages className="h-3 w-3" />
                    {lang === 'en' ? 'Bahasa Indonesia' : 'English Mode'}
                </button>

                <button 
                    onClick={() => {
                        setSoundEnabled(!soundEnabled);
                        if (!soundEnabled) play('click');
                    }}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-mono tracking-widest backdrop-blur-md transition-all uppercase ${soundEnabled ? 'border-cyan-500/50 text-cyan-400 bg-cyan-500/10' : 'border-white/10 text-white/50 bg-black/40'}`}
                >
                    {soundEnabled ? '🔈 Audio ON' : '🔇 Audio OFF'}
                </button>

                <a 
                    href="/heart-detect"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[10px] font-mono tracking-widest text-white/50 hover:text-white hover:border-white/30 backdrop-blur-md transition-all uppercase"
                >
                    ✋ Hand Tracking Demo
                </a>
            </div>

            <div className="fixed top-6 right-6 z-[60] flex items-center gap-4 opacity-50">
                <div className="flex items-center gap-2">
                    <Wifi className="h-3 w-3 text-cyan-400" />
                    <span className="text-[10px] font-mono tracking-widest uppercase">{t.signal}</span>
                </div>
                <div className="h-3 w-[1px] bg-white/20" />
                <span className="text-[10px] font-mono tracking-widest uppercase">{t.encrypted}</span>
            </div>

            {/* Cinematic Experience Stages */}
            <AnimatePresence mode="wait">
                {stage === 'loading' && (
                    <motion.div key="loading" exit={{ opacity: 0 }}>
                        <LoadingScreen lang={lang} onComplete={() => setStage('opening')} />
                    </motion.div>
                )}

                {stage === 'opening' && (
                    <motion.div key="opening" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }}>
                        <OpeningScreen lang={lang} onEnter={() => setStage('analysis')} />
                    </motion.div>
                )}

                {stage === 'analysis' && (
                    <motion.div key="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <SystemAnalysis lang={lang} onComplete={() => setStage('memories')} />
                    </motion.div>
                )}


                {stage === 'memories' && (
                    <motion.div key="memories" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <MemoryFragments lang={lang} onComplete={() => setStage('music')} />
                    </motion.div>
                )}

                {stage === 'music' && (
                    <motion.div key="music" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <MusicSection lang={lang} onComplete={() => setStage('failure')} />
                    </motion.div>
                )}

                {stage === 'failure' && (
                    <motion.div key="failure" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <SystemFailure lang={lang} onComplete={() => setStage('sincerity')} />
                    </motion.div>
                )}

                {stage === 'sincerity' && (
                    <motion.div key="sincerity" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <HandInteraction lang={lang} onComplete={() => setStage('confession')} />
                    </motion.div>
                )}

                {stage === 'confession' && (
                    <motion.div key="confession" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <FinalConfession lang={lang} onComplete={() => setStage('ending')} />
                    </motion.div>
                )}

                {stage === 'ending' && (
                    <motion.div key="ending" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                        <EndingSection lang={lang} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
