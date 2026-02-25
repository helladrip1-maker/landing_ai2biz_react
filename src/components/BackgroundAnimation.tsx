import React, { useEffect, useState, useRef } from 'react';

export const BackgroundAnimation: React.FC = () => {
    const [animatedScrollY, setAnimatedScrollY] = useState(0);
    const [time, setTime] = useState(0);
    const scrollTarget = useRef(0);
    const requestRef = useRef<number>(null);

    useEffect(() => {
        const handleScroll = () => {
            scrollTarget.current = window.scrollY;
        };

        const animate = (t: number) => {
            setTime(t / 1000); // Current time in seconds for floating effect

            // Smoothly interpolate towards target scroll position
            setAnimatedScrollY(prev => {
                const diff = scrollTarget.current - prev;
                if (Math.abs(diff) < 0.1) return scrollTarget.current;
                return prev + diff * 0.1; // Ease factor
            });

            requestRef.current = requestAnimationFrame(animate);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        requestRef.current = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, []);

    // Individual shape configurations
    const shapes = [
        { id: 'orb-1', type: 'orb', parallaxY: -0.12, parallaxX: 0.04, rotSpeed: 0.03, baseScale: 1, floatAmp: 15, floatFreq: 0.5 },
        { id: 'orb-2', type: 'orb', parallaxY: -0.08, parallaxX: -0.06, rotSpeed: -0.02, baseScale: 1.1, floatAmp: 20, floatFreq: 0.3 },
        { id: 'ring-1', type: 'ring', parallaxY: -0.18, parallaxX: 0.02, rotSpeed: 0.06, baseScale: 1, floatAmp: 25, floatFreq: 0.4 },
        { id: 'orb-3', type: 'orb', parallaxY: -0.06, parallaxX: 0.07, rotSpeed: 0.02, baseScale: 0.9, floatAmp: 12, floatFreq: 0.6 },
        { id: 'ring-2', type: 'ring', parallaxY: -0.1, parallaxX: -0.04, rotSpeed: -0.04, baseScale: 1.05, floatAmp: 18, floatFreq: 0.35 },
    ];

    return (
        <div className="bg-3d-wrapper" id="bg3dWrapper">
            {shapes.map((shape) => {
                const yScroll = animatedScrollY * shape.parallaxY;
                const xScroll = animatedScrollY * shape.parallaxX;
                const rotation = animatedScrollY * shape.rotSpeed + (time * 5); // Base rotation + continuous

                // Secondary floating effect
                const floatY = Math.sin(time * shape.floatFreq) * shape.floatAmp;
                const floatX = Math.cos(time * shape.floatFreq * 0.7) * (shape.floatAmp * 0.5);

                const scale = shape.baseScale + Math.sin(time * 0.5) * 0.03;

                return (
                    <div
                        key={shape.id}
                        className={`bg-3d-shape ${shape.type} ${shape.id}`}
                        style={{
                            transform: `translate3d(${xScroll + floatX}px, ${yScroll + floatY}px, 0) rotate(${rotation}deg) scale(${scale})`,
                        }}
                    ></div>
                );
            })}
        </div>
    );
};
