import { useEffect, useState } from "react";

export function useAnimatedCounter(target: number, isFloat: boolean = false, prefix = '', suffix = '') {
    const [value, setValue] = useState(0);
    const [hasStarted, setHasStarted] = useState(false);

    useEffect(() => {
        if (!hasStarted) return;

        let startTime: number;
        let animationFrameId: number;
        const duration = 1500;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            // ease-out cubic
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = target * ease;

            setValue(current);

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(animate);
            } else {
                setValue(target);
            }
        };

        animationFrameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrameId);
    }, [target, hasStarted]);

    return {
        value: isFloat ? `${prefix}${value.toFixed(1)}${suffix}` : `${prefix}${Math.round(value)}${suffix}`,
        startAnimation: () => setHasStarted(true)
    };
}
