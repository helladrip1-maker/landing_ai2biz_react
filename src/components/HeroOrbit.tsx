import { useEffect, useState } from 'react';

const blocks = [
    {
        title: "Заявки ×2.5", sub: "Рост конверсий", icon: "/icons/Section 1. Hero/Заявки ×2.5.svg"
    },
    {
        title: "Окупаемость", sub: "от 2 недель", icon: "/icons/Section 1. Hero/Окупаемость.svg"
    },
    {
        title: "Авто-квалификация", sub: "Продажи только квалам", icon: "/icons/Section 1. Hero/automatic qualification.svg"
    },
    {
        title: "Лид не забудет про вас", sub: "Бот дожмёт до анкеты", icon: "/icons/Section 1. Hero/Лид не забудет про вас.svg"
    },
    {
        title: "Все лиды в CRM", sub: "Бот заполнит карточку", icon: "/icons/Section 1. Hero/Все лиды в CRM.svg"
    },
    {
        title: "Ответы 24/7", sub: "Без выходных", icon: "/icons/Section 1. Hero/Ответы 24:7.svg"
    }
];

export function HeroOrbit() {
    const [angle, setAngle] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        let animationFrame: number;
        let lastTime: number = performance.now();

        const animate = (time: number) => {
            const dt = (time - lastTime) / 1000;
            // Slightly faster rotation for better dynamic feel
            setAngle(prev => (prev + dt * 0.4) % (Math.PI * 2));
            lastTime = time;
            animationFrame = requestAnimationFrame(animate);
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, []);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Radius for the vertical circle - even smaller to make them touch (вплотную)
    const radiusY = isMobile ? 80 : 90;
    const radiusZ = isMobile ? 60 : 70;

    return (
        <div className="absolute inset-0 pointer-events-none z-10" style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}>
            {/* Positioned in the "red rectangle" area: horizontally between text and robot, vertically centered in hero */}
            <div className={`absolute left-1/2 w-0 h-0 flex items-center justify-center
                ${isMobile ? 'top-[22%]' : 'top-[18%] -translate-x-[60%]'}`}
                style={{
                    ...(!isMobile ? { marginLeft: '-180px' } : {}),
                    marginTop: '-170px'
                }}
            >
                {blocks.map((block, i) => {
                    const blockAngle = angle + (i * ((Math.PI * 2) / blocks.length));

                    // Circular motion on Y and Z axes
                    // Math.sin(blockAngle) for Y (up/down)
                    // Math.cos(blockAngle) for Z (front/back)
                    const y = Math.sin(blockAngle) * radiusY;
                    const z = Math.cos(blockAngle) * radiusZ;

                    // Opacity and scaling logic based on Z position
                    // Z goes from -radiusZ (back) to +radiusZ (front)
                    const normalizedZ = (z + radiusZ) / (2 * radiusZ); // 0 to 1

                    // We want only cards in the "front half" to be clearly visible (roughly 3 at a time)
                    const opacity = Math.max(0, (normalizedZ - 0.3) * 1.5);
                    const scale = 0.8 + (normalizedZ * 0.3); // Scale from 0.8 to 1.1

                    // Higher Z means front-most card
                    const zIndex = Math.round(normalizedZ * 100);

                    // Skip rendering if practically invisible
                    if (opacity <= 0.05) return null;

                    return (
                        <div
                            key={i}
                            className="hero-float-card pointer-events-auto"
                            style={{
                                transform: `translate3d(0, ${y}px, ${z}px) scale(${scale})`,
                                zIndex: zIndex,
                                opacity: opacity,
                                // Blur background cards more
                                filter: `blur(${(1 - normalizedZ) * 4}px)`,
                                left: '-140px',
                                top: '-40px',
                                minWidth: 'max-content',
                                margin: 0,
                                position: 'absolute',
                                willChange: 'transform, opacity'
                            }}
                        >
                            <span className="w-11 h-11 flex-shrink-0 bg-accent" style={{ maskImage: `url('${block.icon}')`, WebkitMaskImage: `url('${block.icon}')`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                            <div>
                                <div className="card-text">{block.title}</div>
                                <div className="card-sub">{block.sub}</div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
