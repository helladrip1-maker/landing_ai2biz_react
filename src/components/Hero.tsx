import React, { useEffect, Suspense, lazy } from "react";
import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

const HeroSpline = lazy(() => import('./HeroSpline').then(m => ({ default: m.HeroSpline })));
import { HeroOrbit } from "./HeroOrbit";

export function Hero() {
    const { value: count1, startAnimation: startCount1 } = useAnimatedCounter(15);
    const { value: count2, startAnimation: startCount2 } = useAnimatedCounter(8);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startCount1();
                startCount2();
                observer.disconnect();
            }
        }, { threshold: 0.5 });

        const statsEl = document.querySelector('.hero-stats');
        if (statsEl) observer.observe(statsEl);

        return () => observer.disconnect();
    }, [startCount1, startCount2]);

    useEffect(() => {
        // Reveal Observer
        const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target as HTMLElement;
                    const i = getComputedStyle(el).getPropertyValue('--i');
                    if (i) {
                        el.style.transitionDelay = `${parseInt(i) * 120}ms`;
                    }
                    el.classList.add('visible');
                    revealObserver.unobserve(el);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach(el => revealObserver.observe(el));

        // Parallax
        const parallaxElements = document.querySelectorAll('.parallax-element');
        const onScroll = () => {
            const scrollY = window.scrollY;
            parallaxElements.forEach((element, i) => {
                const el = element as HTMLElement;
                const speed = 0.03 + i * 0.02;
                el.style.transform = `translateY(${- scrollY * speed}px)`;
            });
        };
        if (parallaxElements.length > 0) {
            window.addEventListener('scroll', onScroll, { passive: true });
        }

        return () => {
            window.removeEventListener('scroll', onScroll);
            revealObserver.disconnect();
        };
    }, []);

    return (
        <section className="hero" id="hero">
            <Suspense fallback={<div className="absolute inset-0 bg-white" />}>
                <HeroSpline />
            </Suspense>
            <div className="container-custom relative z-10 pointer-events-none">
                <div className="hero-content">
                    <div className="hero-text pointer-events-auto">
                        <h1 className="hero-title reveal"><span className="highlight clip-text-gradient">Увеличиваем прибыль</span> и снижаем ручной труд</h1>
                        <p className="hero-subtitle-line reveal">с помощью ТГ-ботов и ИИ</p>
                        <p className="hero-desc reveal">Автоматизируем бизнес-процессы и продажи через Telegram-ботов и искусственный интеллект. Быстро, безопасно и начинает окупаться через 2-3 недели.</p>
                        <div className="hero-buttons reveal">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-primary">
                                Попасть на разбор
                                <img src="/icons/ctas/arrowupright.svg" alt="Arrow" className="btn-icon w-5 h-5 ml-2 flex-shrink-0" />
                            </a>
                            <a href="#cases" className="btn btn-secondary">
                                Изучить кейсы
                                <span className="w-5 h-5 ml-2 flex-shrink-0 bg-primary" style={{ maskImage: "url('/icons/section-1-hero/examine-cases.svg')", WebkitMaskImage: "url('/icons/section-1-hero/examine-cases.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                            </a>
                        </div>
                        <div className="hero-stats reveal">
                            <div>
                                <div className="hero-stat-value">{count1}</div>
                                <div className="hero-stat-label">Реализованных проектов за год</div>
                            </div>
                            <div>
                                <div className="hero-stat-value">2-3 <span style={{ fontSize: "0.7em" }}>недели</span></div>
                                <div className="hero-stat-label">Начинает окупаться через</div>
                            </div>
                            <div>
                                <div className="hero-stat-value">{count2}</div>
                                <div className="hero-stat-label">Человек в команде</div>
                            </div>
                        </div>
                    </div>
                    <div className="hero-visual reveal-right relative">
                        <div className="hero-badge absolute z-30 top-[35%] left-1/2 -translate-x-1/2 pointer-events-auto" style={{ marginTop: '130px', marginLeft: '75px' }}>
                            <span className="w-4 h-4 mr-2 flex-shrink-0 bg-primary" style={{ maskImage: "url('/icons/section-1-hero/antikrizisnaya-avtomatizatsiya.svg')", WebkitMaskImage: "url('/icons/section-1-hero/antikrizisnaya-avtomatizatsiya.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                            Антикризисная автоматизация
                        </div>
                        <HeroOrbit />
                    </div>
                </div>
            </div>
        </section>
    );
}
