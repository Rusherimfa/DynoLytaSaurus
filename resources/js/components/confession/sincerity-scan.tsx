import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { Language } from '../../types/confession';

interface Props {
    lang: Language;
    onComplete: () => void;
}

export default function SincerityScan({ lang, onComplete }: Props) {
    const [status, setStatus] = useState(0);

    const messages = lang === 'en' ? [
        'Initiating Sincerity Scan...',
        'Analyzing sender intentions...',
        'Checking vulnerability levels...',
        'Authenticating genuine feelings...',
        'Scan complete: 100% Sincere.'
    ] : [
        'Memulai Pemindaian Ketulusan...',
        'Menganalisis niat pengirim...',
        'Memeriksa tingkat keterbukaan...',
        'Mengautentikasi perasaan murni...',
        'Pemindaian selesai: 100% Tulus.'
    ];

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i < messages.length - 1) {
                setStatus(prev => prev + 1);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(onComplete, 2000);
            }
        }, 1500);
        return () => clearInterval(timer);
    }, [messages.length, onComplete]);

    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center bg-black font-mono">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center"
            >
                <div className="relative mb-12 h-32 w-32">
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/30"
                    />
                    <div className="absolute inset-4 flex items-center justify-center">
                        <UserCheck className="h-12 w-12 text-cyan-400" />
                    </div>
                    <motion.div 
                        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-full bg-cyan-500/10 blur-xl"
                    />
                </div>
                <div className="space-y-4 text-center">
                    {messages.slice(0, status + 1).map((msg, idx) => (
                        <motion.p 
                            key={idx}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-xs tracking-widest uppercase ${idx === status ? 'text-cyan-400' : 'text-gray-600'}`}
                        >
                            {msg}
                        </motion.p>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
