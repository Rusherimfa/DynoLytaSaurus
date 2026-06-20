import { useEffect, useRef } from 'react';

interface Petal {
    x: number;
    y: number;
    size: number;
    speedY: number;
    speedX: number;
    rotation: number;
    rotationSpeed: number;
    sway: number;
    swaySpeed: number;
    opacity: number;
    type: 'sakura' | 'heart' | 'glow';
}

export default function FallingPetals() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        const petals: Petal[] = [];
        const maxPetals = 40;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const createPetal = (init = false): Petal => {
            const size = Math.random() * 8 + 6;
            const typeRand = Math.random();
            let type: 'sakura' | 'heart' | 'glow' = 'sakura';
            
            if (typeRand < 0.65) {
                type = 'sakura';
            } else if (typeRand < 0.8) {
                type = 'heart';
            } else {
                type = 'glow';
            }

            return {
                x: Math.random() * canvas.width,
                y: init ? Math.random() * canvas.height : -20,
                size,
                speedY: Math.random() * 1.2 + 0.8,
                speedX: (Math.random() - 0.5) * 0.8,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                sway: Math.random() * Math.PI * 2,
                swaySpeed: Math.random() * 0.02 + 0.01,
                opacity: Math.random() * 0.4 + 0.4,
                type
            };
        };

        // Initialize petals
        for (let i = 0; i < maxPetals; i++) {
            petals.push(createPetal(true));
        }

        const drawSakura = (c: CanvasRenderingContext2D, x: number, y: number, r: number, size: number, opacity: number) => {
            c.save();
            c.translate(x, y);
            c.rotate(r);
            c.beginPath();
            
            // Soft gradient pink
            const grad = c.createRadialGradient(0, 0, 0, 0, 0, size);
            grad.addColorStop(0, `rgba(255, 192, 203, ${opacity})`);
            grad.addColorStop(0.8, `rgba(255, 105, 180, ${opacity * 0.8})`);
            grad.addColorStop(1, `rgba(255, 20, 147, 0)`);
            c.fillStyle = grad;

            // Draw a cute cherry blossom petal shape
            c.moveTo(0, 0);
            c.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
            c.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
            c.fill();
            c.restore();
        };

        const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, r: number, size: number, opacity: number) => {
            c.save();
            c.translate(x, y);
            c.rotate(r);
            c.beginPath();
            
            c.fillStyle = `rgba(244, 63, 94, ${opacity * 0.8})`; // Cute pink/red heart

            c.moveTo(0, 0);
            c.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
            c.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
            c.fill();

            // Make it extra cute with a glowing center
            c.beginPath();
            c.fillStyle = `rgba(255, 255, 255, ${opacity * 0.4})`;
            c.moveTo(0, size * 0.2);
            c.bezierCurveTo(-size / 4, -size / 4, -size / 2, size / 6, 0, size * 0.8);
            c.bezierCurveTo(size / 2, size / 6, size / 4, -size / 4, 0, size * 0.2);
            c.fill();
            
            c.restore();
        };

        const drawGlow = (c: CanvasRenderingContext2D, x: number, y: number, size: number, opacity: number) => {
            c.save();
            c.beginPath();
            const grad = c.createRadialGradient(x, y, 0, x, y, size * 2);
            grad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
            grad.addColorStop(0.3, `rgba(255, 182, 193, ${opacity * 0.6})`);
            grad.addColorStop(1, 'rgba(255, 192, 203, 0)');
            c.fillStyle = grad;
            c.arc(x, y, size * 2, 0, Math.PI * 2);
            c.fill();
            c.restore();
        };

        const update = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            for (let i = 0; i < petals.length; i++) {
                const p = petals[i];
                p.y += p.speedY;
                p.sway += p.swaySpeed;
                p.x += Math.sin(p.sway) * 0.5 + p.speedX;
                p.rotation += p.rotationSpeed;

                // Re-create petal if out of bounds
                if (p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20) {
                    petals[i] = createPetal();
                    continue;
                }

                if (p.type === 'sakura') {
                    drawSakura(ctx, p.x, p.y, p.rotation, p.size, p.opacity);
                } else if (p.type === 'heart') {
                    drawHeart(ctx, p.x, p.y, p.rotation, p.size * 0.8, p.opacity);
                } else {
                    drawGlow(ctx, p.x, p.y, p.size * 0.5, p.opacity);
                }
            }

            animationFrameId = requestAnimationFrame(update);
        };

        update();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-[45] opacity-80"
        />
    );
}
