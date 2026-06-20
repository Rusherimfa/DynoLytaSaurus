import { useEffect, useRef } from 'react';

const SFX = {
    click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    beep: 'https://assets.mixkit.co/active_storage/sfx/2558/2558-preview.mp3',
    glitch: 'https://assets.mixkit.co/active_storage/sfx/2143/2143-preview.mp3',
    ambient: 'https://www.soundjay.com/communication/sounds/data-transfer-1.mp3',
    typing: 'https://assets.mixkit.co/active_storage/sfx/2573/2573-preview.mp3',
    heartbeat: 'https://assets.mixkit.co/active_storage/sfx/2280/2280-preview.mp3',
    success: 'https://assets.mixkit.co/active_storage/sfx/2585/2585-preview.mp3'
};

export function useAudio() {
    const audioRefs = useRef<Record<string, HTMLAudioElement>>({});

    useEffect(() => {
        Object.entries(SFX).forEach(([key, url]) => {
            const audio = new Audio(url);
            audio.preload = 'auto';
            audioRefs.current[key] = audio;
        });
    }, []);

    const play = (key: keyof typeof SFX, volume = 0.5, loop = false) => {
        const audio = audioRefs.current[key];
        if (audio) {
            audio.volume = volume;
            audio.loop = loop;
            audio.currentTime = 0;
            audio.play().catch(() => {
                // Ignore autoplay errors
            });
        }
    };

    const stop = (key: keyof typeof SFX) => {
        const audio = audioRefs.current[key];
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    };

    return { play, stop };
}
