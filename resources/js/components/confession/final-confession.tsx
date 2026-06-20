import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { Heart, Sparkles } from 'lucide-react';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onComplete: () => void;
}

class Particle {
    x: number;
    y: number;
    size: number;
    color: string;
    velocity: { x: number; y: number };

    constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.size = Math.random() * 2 + 1;
        this.color = `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, ${Math.random() * 0.4 + 0.2})`;
        this.velocity = { x: (Math.random() - 0.5) * 0.3, y: (Math.random() - 0.5) * 0.3 };
    }

    update(canvasWidth: number, canvasHeight: number) {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        if (this.x < 0 || this.x > canvasWidth) this.velocity.x *= -1;
        if (this.y < 0 || this.y > canvasHeight) this.velocity.y *= -1;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default function FinalConfession({ lang, onComplete }: Props) {
    const [text, setText] = useState('');
    const [showConfession, setShowConfession] = useState(false);
    const [proposalStage, setProposalStage] = useState<'none' | 'typing' | 'deciding' | 'accepted'>('none');
    const [proposalText, setProposalText] = useState('');
    const [rejectCount, setRejectCount] = useState(0);
    const [rejectPos, setRejectPos] = useState({ x: 0, y: 0 });
    const { play, stop } = useAudio();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    
    const t = translations[lang];
    const fullText = t.confession_typing;
    const proposalQuestion = t.proposal_text;

    useEffect(() => {
        if (!canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const updateSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            particles.current = [];
            for (let i = 0; i < 200; i++) {
                particles.current.push(new Particle(canvas.width, canvas.height));
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);

        let animationFrame: number;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.current.forEach(p => {
                p.update(canvas.width, canvas.height);
                p.draw(ctx);
            });
            animationFrame = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            window.removeEventListener('resize', updateSize);
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    useEffect(() => {
        let i = 0;
        const timer = setInterval(() => {
            if (i <= fullText.length) {
                setText(fullText.slice(0, i));
                if (i % 3 === 0) play('typing', 0.1);
                i++;
            } else {
                clearInterval(timer);
                setTimeout(() => {
                    setShowConfession(true);
                    play('beep', 0.5);
                    setTimeout(() => setProposalStage('typing'), 3000);
                }, 1500);
            }
        }, 70);
        return () => clearInterval(timer);
    }, [fullText, play]);

    useEffect(() => {
        if (proposalStage === 'typing') {
            let i = 0;
            const timer = setInterval(() => {
                if (i <= proposalQuestion.length) {
                    setProposalText(proposalQuestion.slice(0, i));
                    if (i % 2 === 0) play('typing', 0.1);
                    i++;
                } else {
                    clearInterval(timer);
                    setTimeout(() => setProposalStage('deciding'), 1000);
                }
            }, 70);
            return () => clearInterval(timer);
        }
    }, [proposalStage, proposalQuestion, play]);

    const handleRejectHover = () => {
        const randomX = Math.random() * 400 - 200;
        const randomY = Math.random() * 400 - 200;
        setRejectPos({ x: randomX, y: randomY });
        setRejectCount(prev => prev + 1);
        play('click', 0.3);
    };

    const handleAccept = () => {
        setProposalStage('accepted');
        play('success', 0.6);
        play('heartbeat', 0.4, true);
        setTimeout(() => {
            stop('heartbeat');
            onComplete();
        }, 8000);
    };

    const currentRejectMsg = t.reject_messages[Math.min(rejectCount, t.reject_messages.length - 1)];

    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-transparent px-6 font-sans">
            {/* Romantic Sparkles Canvas */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-60 mix-blend-screen pointer-events-none" />

            {/* Soft Pink Aurora Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] h-[120%] w-[120%] bg-[radial-gradient(ellipse_at_center,rgba(255,105,180,0.15)_0%,transparent_70%)] animate-[pulse_6s_ease-in-out_infinite]" />
                <div className="absolute bottom-[-30%] right-[-10%] h-[120%] w-[120%] bg-[radial-gradient(ellipse_at_center,rgba(255,20,147,0.1)_0%,transparent_70%)] animate-[pulse_8s_ease-in-out_infinite]" style={{ animationDelay: '2s' }} />
            </div>

            <div className="z-10 text-center w-full max-w-4xl relative">
                {/* Decorative Frames */}
                <div className="absolute -top-32 left-1/2 -translate-x-1/2 opacity-40">
                    <Heart className="h-16 w-16 text-pink-300 fill-pink-300/20 drop-shadow-[0_0_15px_rgba(255,105,180,0.6)] animate-pulse" />
                </div>

                <div className="min-h-[140px] mb-8">
                    <p className="text-2xl font-serif italic tracking-wide text-white/90 md:text-4xl leading-relaxed drop-shadow-[0_0_15px_rgba(255,105,180,0.5)]">
                        {text}
                        {proposalStage === 'none' && (
                            <motion.span 
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block h-8 w-[2px] bg-pink-400 align-middle ml-1 shadow-[0_0_8px_rgba(255,105,180,0.8)]"
                            />
                        )}
                    </p>
                </div>

                <AnimatePresence>
                    {showConfession && proposalStage !== 'accepted' && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                            className="flex flex-col items-center"
                        >
                            <motion.h3 
                                className="text-6xl font-bold tracking-[0.1em] text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-300 to-pink-500 mb-4 lg:text-9xl drop-shadow-[0_0_30px_rgba(255,105,180,0.4)] font-serif italic"
                            >
                                {t.confession_main}
                            </motion.h3>
                            
                            {proposalStage === 'none' && (
                                <p className="mt-6 text-sm tracking-[0.4em] text-pink-200/80 uppercase max-w-md leading-relaxed font-bold">
                                    {t.confession_sub}
                                </p>
                            )}

                            {proposalStage !== 'none' && (
                                <div className="mt-14 min-h-[250px] flex flex-col items-center">
                                    <p className="text-3xl font-bold tracking-wider text-white md:text-5xl drop-shadow-[0_0_20px_rgba(255,105,180,0.6)] font-serif italic">
                                        {proposalText}
                                        <motion.span 
                                            animate={{ opacity: [0, 1, 0] }}
                                            transition={{ repeat: Infinity, duration: 0.8 }}
                                            className="inline-block h-10 w-[3px] bg-white align-middle ml-2 rounded-full shadow-[0_0_10px_white]"
                                        />
                                    </p>

                                    {proposalStage === 'deciding' && (
                                        <div className="relative mt-20 flex flex-col md:flex-row items-center justify-center gap-8 w-full">
                                            <motion.button 
                                                onClick={handleAccept}
                                                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(255,105,180,0.8)' }}
                                                whileTap={{ scale: 0.95 }}
                                                className="z-20 rounded-full bg-gradient-to-r from-pink-500 to-rose-400 px-14 py-5 text-sm font-bold tracking-[0.3em] text-white shadow-[0_10px_30px_rgba(255,105,180,0.4)] transition-all uppercase border border-white/20"
                                            >
                                                {t.btn_accept}
                                            </motion.button>

                                            <motion.button 
                                                animate={{ x: rejectPos.x, y: rejectPos.y }}
                                                onClick={handleRejectHover}
                                                className="rounded-full border border-pink-300/30 bg-white/5 px-10 py-4 text-xs font-bold tracking-[0.2em] text-pink-200/70 hover:bg-white/10 hover:text-pink-100 transition-all uppercase backdrop-blur-md"
                                            >
                                                {rejectCount > 0 ? currentRejectMsg : t.btn_reject}
                                            </motion.button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {proposalStage === 'accepted' && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20 }}
                            className="flex flex-col items-center gap-8"
                        >
                            <motion.div 
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-pink-500/30 blur-[50px] rounded-full" />
                                <Heart className="relative z-10 h-40 w-40 text-pink-400 fill-pink-400 drop-shadow-[0_0_30px_rgba(255,105,180,0.8)]" />
                            </motion.div>
                            <div className="space-y-6">
                                <h3 className="text-6xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-200 lg:text-8xl drop-shadow-[0_0_20px_rgba(255,105,180,0.5)] font-serif italic">
                                    {lang === 'en' ? 'THANK YOU' : 'TERIMA KASIH'}
                                </h3>
                                <p className="text-sm md:text-base tracking-[0.3em] text-pink-300 uppercase font-medium">
                                    {lang === 'en' ? 'Starting our journey as one.' : 'Memulai perjalanan kita bersama.'}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Cute Corner Accents */}
            <div className="absolute top-10 left-10 opacity-30 pointer-events-none">
                <Sparkles className="h-8 w-8 text-pink-300" />
            </div>
            <div className="absolute bottom-10 right-10 opacity-30 pointer-events-none">
                <Sparkles className="h-8 w-8 text-rose-300" />
            </div>
        </div>
    );
}
