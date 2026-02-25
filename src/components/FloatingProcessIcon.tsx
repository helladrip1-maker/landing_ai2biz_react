import React, { useState, useEffect, useRef } from 'react';

interface FloatingProcessIconProps {
    index: number;
    side: 'left' | 'right';
}

export const FloatingProcessIcon: React.FC<FloatingProcessIconProps> = ({ index, side }) => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            // Calculate distance from center (normalized -1 to 1)
            const dx = (e.clientX - centerX) / (window.innerWidth / 2);
            const dy = (e.clientY - centerY) / (window.innerHeight / 2);

            // Filter by proximity - only react if mouse is somewhat close
            const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));
            if (dist < 400) {
                setMousePos({ x: dx * 25, y: dy * 25 });
                setIsHovered(true);
            } else {
                setMousePos({ x: 0, y: 0 });
                setIsHovered(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const iconPath = `/icons/how-we-work/${index}.svg`;

    return (
        <div
            ref={containerRef}
            className={`timeline-icon-container ${side}`}
            style={{
                transform: `translateY(-50%) translate3d(${mousePos.x}px, ${mousePos.y}px, 0) rotateX(${-mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)`,
                transition: isHovered ? 'transform 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67)' : 'transform 1.5s ease-out'
            }}
        >
            <div className="process-icon-float-wrapper">
                <img
                    src={iconPath}
                    alt={`Step ${index} Icon`}
                    className="process-3d-icon"
                    loading="lazy"
                />
                <div className="process-icon-shadow"></div>
            </div>
        </div>
    );
};
