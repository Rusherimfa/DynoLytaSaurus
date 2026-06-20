import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Sparkles, ScanLine, Hand, Cpu, Heart, CheckCircle2 } from 'lucide-react';
import * as mpHands from '@mediapipe/hands';
import * as mpCamera from '@mediapipe/camera_utils';

const Hands = (window as any).Hands || (mpHands as any).Hands || (mpHands as any).default?.Hands;
const Camera = (window as any).Camera || (mpCamera as any).Camera || (mpCamera as any).default?.Camera;
type Results = any;

import { Language } from '../../types/confession';
import { translations } from '../../data/confession-translations';
import { useAudio } from '../../hooks/use-audio';

interface Props {
    lang: Language;
    onComplete: () => void;
}

class Particle {
    x: number;
    y: number;
    z: number;
    targetX: number;
    targetY: number;
    targetZ: number;
    size: number;
    baseColor: string;
    currentColor: string;
    velocity: { x: number; y: number; z: number };
    friction: number;
    ease: number;
    glow: boolean = false;

    constructor(canvasWidth: number, canvasHeight: number) {
        this.x = Math.random() * canvasWidth;
        this.y = Math.random() * canvasHeight;
        this.z = Math.random() * 1000 - 500;
        this.targetX = this.x;
        this.targetY = this.y;
        this.targetZ = this.z;
        this.size = Math.random() * 2 + 1;
        this.baseColor = `rgba(${Math.floor(Math.random() * 100 + 155)}, ${Math.floor(Math.random() * 100 + 155)}, 255, ${Math.random() * 0.5 + 0.3})`;
        this.currentColor = this.baseColor;
        this.velocity = { x: (Math.random() - 0.5) * 0.5, y: (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 0.5 };
        this.friction = 0.95;
        this.ease = 0.1;
    }

    update(width: number, height: number, isVortex: boolean = false, mode: 'normal' | 'peace' | 'rock' | 'ok' | 'ily' = 'normal') {
        if (isVortex) {
            const centerX = width / 2;
            const centerY = height / 2;
            const dx = centerX - this.x;
            const dy = centerY - this.y;
            const dz = -this.z;
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
            const force = 1.2;
            const angle = Math.atan2(dy, dx);
            this.velocity.x += (dx / distance) * force + Math.cos(angle + Math.PI / 2) * 5;
            this.velocity.y += (dy / distance) * force + Math.sin(angle + Math.PI / 2) * 5;
            this.velocity.z += (dz / distance) * force;
            this.velocity.x *= 0.98;
            this.velocity.y *= 0.98;
            this.velocity.z *= 0.98;
        } else {
            const dx = this.targetX - this.x;
            const dy = this.targetY - this.y;
            const dz = this.targetZ - this.z;
            this.x += dx * this.ease;
            this.y += dy * this.ease;
            this.z += dz * this.ease;

            if (mode === 'rock') {
                this.velocity.x += (Math.random() - 0.5) * 3;
                this.velocity.y += (Math.random() - 0.5) * 3;
                this.velocity.z += (Math.random() - 0.5) * 3;
            }
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.z += this.velocity.z;

        if (mode === 'peace') {
            this.currentColor = `rgba(255, 100, 255, ${Math.random() * 0.5 + 0.5})`;
            this.glow = true;
        } else if (mode === 'ok') {
            this.currentColor = `rgba(0, 255, 200, ${Math.random() * 0.5 + 0.5})`;
            this.glow = true;
        } else if (mode === 'ily') {
            this.currentColor = `rgba(255, 50, 100, ${Math.random() * 0.7 + 0.3})`;
            this.glow = true;
        } else {
            this.currentColor = this.baseColor;
            this.glow = false;
        }
    }

    draw(ctx: CanvasRenderingContext2D, perspective: number) {
        // 3D projection
        const scaleProjected = perspective / (perspective + this.z);
        const xProjected = (this.x - ctx.canvas.width / 2) * scaleProjected + ctx.canvas.width / 2;
        const yProjected = (this.y - ctx.canvas.height / 2) * scaleProjected + ctx.canvas.height / 2;

        if (scaleProjected > 0) {
            ctx.fillStyle = this.currentColor;
            ctx.beginPath();
            ctx.arc(xProjected, yProjected, this.size * scaleProjected, 0, Math.PI * 2);
            ctx.fill();

            if (this.glow || Math.random() > 0.98) {
                ctx.shadowBlur = this.glow ? 15 * scaleProjected : 10 * scaleProjected;
                ctx.shadowColor = this.glow ? this.currentColor : 'white';
            } else {
                ctx.shadowBlur = 0;
            }
        }
    }
}

export default function HandInteraction({ lang, onComplete }: Props) {
    const t = translations[lang];
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isDetected, setIsDetected] = useState(false);
    const [showVortex, setShowVortex] = useState(false);
    const [isCameraReady, setIsCameraReady] = useState(false);
    const [activeMode, setActiveMode] = useState<'normal' | 'peace' | 'rock' | 'ok' | 'ily'>('normal');
    const { play } = useAudio();
    const hasPlayedSuccess = useRef(false);
    const particles = useRef<Particle[]>([]);
    
    // 3D Tilt based on hand
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const rotateX = useSpring(mouseY, { stiffness: 100, damping: 30 });
    const rotateY = useSpring(mouseX, { stiffness: 100, damping: 30 });
    const handX = useRef(0);
    const handY = useRef(0);
    const isHandPresentState = useRef(false);
    
    const getTextPoints = (width: number, height: number) => {
        const points: {x: number, y: number, z: number}[] = [];
        const scale = Math.min(width, height) / 450;
        const centerX = width / 2;
        const centerY = height / 2;
        const baseZ = 0;

        // I
        for(let i=0; i<15; i++) points.push({x: centerX - 180*scale, y: centerY - 60*scale + i*8*scale, z: baseZ});

        // LOVE
        for(let i=0; i<15; i++) points.push({x: centerX - 130*scale, y: centerY - 60*scale + i*8*scale, z: baseZ});
        for(let i=0; i<8; i++) points.push({x: centerX - 130*scale + i*8*scale, y: centerY + 60*scale, z: baseZ});
        for(let i=0; i<16; i++) {
            const a = (i/16)*Math.PI*2;
            points.push({x: centerX - 50*scale + Math.cos(a)*35*scale, y: centerY + Math.sin(a)*35*scale, z: baseZ});
        }
        for(let i=0; i<8; i++) points.push({x: centerX + 10*scale + i*4*scale, y: centerY - 60*scale + i*15*scale, z: baseZ});
        for(let i=0; i<8; i++) points.push({x: centerX + 70*scale - i*4*scale, y: centerY - 60*scale + i*15*scale, z: baseZ});
        for(let i=0; i<15; i++) points.push({x: centerX + 100*scale, y: centerY - 60*scale + i*8*scale, z: baseZ});
        for(let i=0; i<8; i++) points.push({x: centerX + 100*scale + i*8*scale, y: centerY - 60*scale, z: baseZ});
        for(let i=0; i<6; i++) points.push({x: centerX + 100*scale + i*8*scale, y: centerY, z: baseZ});
        for(let i=0; i<8; i++) points.push({x: centerX + 100*scale + i*8*scale, y: centerY + 60*scale, z: baseZ});

        // YOU
        const yBase = centerY + 120*scale;
        for(let i=0; i<6; i++) points.push({x: centerX - 60*scale - i*4*scale, y: yBase - 40*scale + i*7*scale, z: baseZ});
        for(let i=0; i<6; i++) points.push({x: centerX - 60*scale + i*4*scale, y: yBase - 40*scale + i*7*scale, z: baseZ});
        for(let i=0; i<6; i++) points.push({x: centerX - 60*scale, y: yBase + i*8*scale, z: baseZ});
        for(let i=0; i<16; i++) {
            const a = (i/16)*Math.PI*2;
            points.push({x: centerX + Math.cos(a)*30*scale, y: yBase + Math.sin(a)*30*scale, z: baseZ});
        }
        for(let i=0; i<10; i++) points.push({x: centerX + 50*scale, y: yBase - 30*scale + i*6*scale, z: baseZ});
        for(let i=0; i<10; i++) points.push({x: centerX + 100*scale, y: yBase - 30*scale + i*6*scale, z: baseZ});
        for(let i=0; i<8; i++) points.push({x: centerX + 50*scale + i*6*scale, y: yBase + 30*scale, z: baseZ});

        // HEART
        for(let i=0; i<50; i++) {
            const t = (i / 50) * Math.PI * 2;
            const x = 16 * Math.pow(Math.sin(t), 3);
            const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
            points.push({x: centerX + x*10*scale, y: centerY + y*10*scale, z: baseZ});
        }

        return points;
    };

    useEffect(() => {
        if (!videoRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const updateCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            if (particles.current.length === 0) {
                for (let i = 0; i < 1500; i++) {
                    particles.current.push(new Particle(canvas.width, canvas.height));
                }
            }
        };

        updateCanvasSize();
        window.addEventListener('resize', updateCanvasSize);

        const hands = new Hands({
            locateFile: (file: string) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        hands.setOptions({
            maxNumHands: 1,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        const isDetectedRef = { current: isDetected };
        const showVortexRef = { current: showVortex };
        const activeModeRef = { current: activeMode };
        const perspective = 800;

        hands.onResults((results: Results) => {
            const isHandPresent = results.multiHandLandmarks && results.multiHandLandmarks.length > 0;
            isHandPresentState.current = isHandPresent;
            
            if (isHandPresent) {
                const landmarks = results.multiHandLandmarks[0];
                const wrist = landmarks[0];
                const indexTip = landmarks[8];
                const middleTip = landmarks[12];
                const ringTip = landmarks[16];
                const pinkyTip = landmarks[20];
                const thumbTip = landmarks[4];
                const palmCenter = landmarks[9];

                // Map hand to 3D Rotation
                const handNormX = (palmCenter.x - 0.5) * 2; // -1 to 1
                const handNormY = (palmCenter.y - 0.5) * 2; // -1 to 1
                mouseX.set(handNormX * 30); // Max 30 deg rotate
                mouseY.set(handNormY * -30);
                
                handX.current = palmCenter.x * canvas.width;
                handY.current = palmCenter.y * canvas.height;

                const x = handX.current;
                const y = handY.current;

                // Enhanced Gesture Detection
                const indexExt = indexTip.y < landmarks[6].y;
                const middleExt = middleTip.y < landmarks[10].y;
                const ringExt = ringTip.y < landmarks[14].y;
                const pinkyExt = pinkyTip.y < landmarks[18].y;
                const thumbExt = Math.sqrt(Math.pow(thumbTip.x - landmarks[2].x, 2) + Math.pow(thumbTip.y - landmarks[2].y, 2)) > 0.1;

                // Gestures
                const isPalm = indexExt && middleExt && ringExt && pinkyExt && thumbExt;
                const isFist = !indexExt && !middleExt && !ringExt && !pinkyExt;
                const isILY = indexExt && pinkyExt && !middleExt && !ringExt && thumbExt;
                const isPeace = indexExt && middleExt && !ringExt && !pinkyExt;
                const isPointer = indexExt && !middleExt && !ringExt && !pinkyExt;
                const isRock = indexExt && pinkyExt && !middleExt && !ringExt && !thumbExt;
                const isOK = !indexExt && middleExt && ringExt && pinkyExt && (Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y) < 0.05);

                // Update mode for visual coloring
                if (isILY) activeModeRef.current = 'ily';
                else if (isPeace) activeModeRef.current = 'peace';
                else if (isRock) activeModeRef.current = 'rock';
                else if (isOK) activeModeRef.current = 'ok';
                else activeModeRef.current = 'normal';
                setActiveMode(activeModeRef.current);

                if (!isDetectedRef.current) {
                    particles.current.forEach((p, idx) => {
                        const dx = p.x - (isPointer ? (1 - indexTip.x) * canvas.width : x); // mirrored
                        const dy = p.y - (isPointer ? indexTip.y * canvas.height : y);
                        const dz = p.z;
                        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
                        
                        if (isPalm && dist < 300) {
                            p.velocity.x += (dx / dist) * 12;
                            p.velocity.y += (dy / dist) * 12;
                            p.velocity.z += (dz / dist) * 12;
                        } else if (isFist && dist < 500) {
                            p.targetX = x + (Math.random() - 0.5) * 80;
                            p.targetY = y + (Math.random() - 0.5) * 80;
                            p.targetZ = (Math.random() - 0.5) * 80;
                            p.ease = 0.25;
                        } else if (isPointer && dist < 250) {
                            // Orbit effect for pointing in 3D
                            const angle = Math.atan2(dy, dx);
                            p.targetX = (1 - indexTip.x) * canvas.width + Math.cos(angle + 0.5) * 120;
                            p.targetY = indexTip.y * canvas.height + Math.sin(angle + 0.5) * 120;
                            p.targetZ = Math.sin(angle * 2) * 100;
                            p.ease = 0.15;
                        } else if (isOK && dist < 350) {
                            // Push away in OK mode
                            p.velocity.x += (dx / dist) * 6;
                            p.velocity.y += (dy / dist) * 6;
                            p.velocity.z += (dz / dist) * 6;
                        } else if (dist < 200) {
                            p.targetX = x + (Math.random() - 0.5) * 150;
                            p.targetY = y + (Math.random() - 0.5) * 150;
                            p.targetZ = (Math.random() - 0.5) * 150;
                            p.ease = 0.1;
                        }
                    });
                }

                if (isILY && !isDetectedRef.current) {
                    isDetectedRef.current = true;
                    setIsDetected(true);
                    if (!hasPlayedSuccess.current) {
                        play('beep', 0.8);
                        hasPlayedSuccess.current = true;
                        const textPoints = getTextPoints(canvas.width, canvas.height);
                        particles.current.forEach((p, idx) => {
                            if (idx < textPoints.length) {
                                p.targetX = textPoints[idx].x;
                                p.targetY = textPoints[idx].y;
                                p.targetZ = textPoints[idx].z;
                                p.ease = 0.05;
                            } else {
                                p.targetX = p.x + (Math.random() - 0.5) * 3000;
                                p.targetY = p.y + (Math.random() - 0.5) * 3000;
                                p.targetZ = p.z + (Math.random() - 0.5) * 3000;
                                p.velocity = { x: (Math.random() - 0.5) * 30, y: (Math.random() - 0.5) * 30, z: (Math.random() - 0.5) * 30 };
                            }
                        });
                        setTimeout(() => {
                            showVortexRef.current = true;
                            setShowVortex(true);
                        }, 4000);
                        setTimeout(onComplete, 9000);
                    }
                }
            } else {
                // If hand not present, slowly reset rotation
                mouseX.set(0);
                mouseY.set(0);
            }
        });

        let animationFrame: number;
        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Sort particles by Z for proper 3D rendering order (back to front)
            particles.current.sort((a, b) => b.z - a.z);
            
            particles.current.forEach(p => {
                p.update(canvas.width, canvas.height, showVortexRef.current, activeModeRef.current);
                p.draw(ctx, perspective);
            });
            ctx.fillStyle = 'rgba(6, 182, 212, 0.03)';
            for (let i = 0; i < canvas.height; i += 4) {
                ctx.fillRect(0, i, canvas.width, 1);
            }
            animationFrame = requestAnimationFrame(render);
        };
        render();

        const camera = new Camera(videoRef.current!, {
            onFrame: async () => {
                if (videoRef.current) await hands.send({ image: videoRef.current });
            },
            width: 1280,
            height: 720
        });
        camera.start().then(() => setIsCameraReady(true));

        return () => {
            camera.stop();
            hands.close();
            window.removeEventListener('resize', updateCanvasSize);
            cancelAnimationFrame(animationFrame);
        };
    }, [onComplete, play]);

    return (
        <div className="relative flex h-screen w-full flex-col items-center justify-center bg-black overflow-hidden font-mono" style={{ perspective: '1200px' }}>
            <video ref={videoRef} className="absolute inset-0 h-full w-full object-cover scale-x-[-1] opacity-30 grayscale contrast-125" playsInline muted />
            <canvas ref={canvasRef} className="absolute inset-0 h-full w-full scale-x-[-1] z-10" />
            
            <div className="absolute inset-0 pointer-events-none z-20">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/20 to-black/80" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,3px_100%]" />
                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
            </div>

            {/* 3D UI Layer */}
            <motion.div 
                style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                className="relative z-30 flex h-full w-full flex-col items-center justify-center pointer-events-none"
            >
                <AnimatePresence>
                    {!isDetected && isCameraReady && (
                        <motion.div 
                            initial={{ opacity: 0, translateZ: 0 }} 
                            animate={{ opacity: 1, translateZ: 100 }} 
                            exit={{ opacity: 0, scale: 0.8, translateZ: -200 }}
                            className="flex flex-col items-center gap-6"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <div className="relative p-12 rounded-full border border-cyan-500/20 bg-black/40 backdrop-blur-md shadow-[0_0_50px_rgba(6,182,212,0.1)]">
                                <ScanLine className="h-24 w-24 text-cyan-400 opacity-80" />
                                <motion.div 
                                    animate={{ rotate: 360 }} 
                                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                                    className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-500/40" 
                                />
                                {/* 3D Floating Mode Indicator */}
                                <motion.div 
                                    className="absolute -right-8 -top-8 px-4 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl flex items-center gap-2"
                                    animate={{ translateZ: 50, y: [0, -10, 0] }}
                                    transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                                >
                                    <Cpu className="h-4 w-4 text-pink-400" />
                                    <span className="text-[10px] tracking-widest text-white uppercase">{activeMode}</span>
                                </motion.div>
                            </div>
                            
                            <motion.div 
                                animate={{ translateZ: 80 }}
                                className="flex flex-col items-center space-y-2 bg-black/50 p-6 rounded-2xl border border-white/5 backdrop-blur-lg"
                            >
                                <h3 className="text-xl font-bold tracking-[0.5em] text-white uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                                    {lang === 'en' ? 'Awaiting Gesture' : 'Menunggu Gestur'}
                                </h3>
                                <p className="text-xs tracking-[0.3em] text-cyan-400 uppercase text-center max-w-sm">
                                    {lang === 'en' 
                                        ? 'Show the "I Love You" sign (🤟) to unlock the dimension' 
                                        : 'Tunjukkan gestur "I Love You" (🤟) untuk membuka dimensi'}
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <AnimatePresence>
                    {isDetected && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.5, translateZ: -200 }} 
                            animate={{ opacity: 1, scale: 1, translateZ: 150 }} 
                            className="fixed inset-0 flex flex-col items-center justify-center pointer-events-none"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <motion.div 
                                initial={{ scale: 0 }} 
                                animate={{ scale: [0, 1.5, 1], rotateY: [0, 180, 360] }} 
                                transition={{ duration: 1.5, type: 'spring' }}
                                className="relative"
                            >
                                <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full" />
                                <Heart className="h-40 w-40 text-pink-500 fill-pink-500 drop-shadow-[0_0_50px_rgba(236,72,153,1)]" />
                                <motion.div 
                                    className="absolute inset-0 flex items-center justify-center"
                                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    <Sparkles className="h-56 w-56 text-cyan-300 absolute" />
                                </motion.div>
                            </motion.div>

                            <motion.div 
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1 }}
                                className="mt-12 text-center"
                                style={{ translateZ: 200 }}
                            >
                                <h2 className="text-3xl font-bold tracking-[0.4em] text-white uppercase drop-shadow-2xl">
                                    {lang === 'en' ? 'Synchronized' : 'Tersinkronisasi'}
                                </h2>
                                <p className="mt-4 text-sm tracking-[0.5em] text-cyan-300 uppercase">
                                    Dimension Shift Initiated
                                </p>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* 3D Border Accents */}
            <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="absolute inset-0 pointer-events-none z-40 flex items-center justify-center">
                <motion.div animate={{ translateZ: 100 }} className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-cyan-500/30 opacity-70" />
                <motion.div animate={{ translateZ: 100 }} className="absolute top-10 right-10 w-20 h-20 border-t-2 border-r-2 border-cyan-500/30 opacity-70" />
                <motion.div animate={{ translateZ: 100 }} className="absolute bottom-10 left-10 w-20 h-20 border-b-2 border-l-2 border-cyan-500/30 opacity-70" />
                <motion.div animate={{ translateZ: 100 }} className="absolute bottom-10 right-10 w-20 h-20 border-b-2 border-r-2 border-cyan-500/30 opacity-70" />
            </motion.div>
        </div>
    );
}
