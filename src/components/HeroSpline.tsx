import Spline from '@splinetool/react-spline';
import { useState, useEffect } from 'react';

export function HeroSpline() {
    const [isMobile, setIsMobile] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    function onLoad(splineApp: any) {
        const bot = splineApp.findObjectByName('Bot');
        if (bot) {
            bot.scale.x = 0.9;
            bot.scale.y = 0.9;
            bot.scale.z = 0.9;
            bot.position.x += 50;
            bot.position.y -= 100;
        }

        const light = splineApp.findObjectByName('Point Light');
        if (light) {
            light.intensity = light.intensity ? light.intensity * 0.4 : 0.4;
        }

        const dirLight = splineApp.findObjectByName('Directional Light');
        if (dirLight) {
            dirLight.intensity = dirLight.intensity ? dirLight.intensity * 0.4 : 0.4;
        }

        if (typeof splineApp.setBackgroundColor === 'function') {
            splineApp.setBackgroundColor('#ffffff');
        }

        // Small delay to ensure internal Spline re-rendering after position changes
        setTimeout(() => setIsLoaded(true), 150);
    }

    return (
        <div
            className="absolute inset-0 w-full h-full z-10 flex items-center justify-center overflow-hidden"
            style={{
                background: '#ffffff', // Ensures white background during loading
                maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
            }}
        >
            <div
                className={`w-full h-full flex items-center justify-center transition-all duration-1000 ease-out
                    ${isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                    ${isMobile ? 'opacity-20 pointer-events-none' : ''}`}
            >
                <Spline
                    scene="https://prod.spline.design/utbtZsN3TDo0o8Xi/scene.splinecode"
                    onLoad={onLoad}
                    style={{
                        width: '100%',
                        height: '100%',
                        background: 'transparent',
                        mixBlendMode: 'multiply',
                        transform: 'scale(1.5) translateX(10%)',
                    }}
                />
            </div>
        </div>
    );
}
