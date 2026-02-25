import { useEffect } from "react";

export function PartnersHero() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('.hero .reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target as HTMLElement;
                    const i = getComputedStyle(el).getPropertyValue('--i');
                    if (i) {
                        el.style.transitionDelay = `${parseInt(i) * 120}ms`;
                    }
                    el.classList.add('visible');
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="hero" id="hero">
            <div className="container">
                <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <div className="hero-text" style={{ maxWidth: '100%', width: '100%' }}>
                        <div className="hero-badge reveal" style={{ margin: '0 auto 20px' }}>
                            <span className="inline-block w-5 h-5 mr-2 bg-primary flex-shrink-0" style={{ maskImage: "url('/icons/Page 2. Partnership/Section 1. Hero/dollarsign.arrow.trianglehead.counterclockwise.rotate.90.svg')", WebkitMaskImage: "url('/icons/Page 2. Partnership/Section 1. Hero/dollarsign.arrow.trianglehead.counterclockwise.rotate.90.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                            Партнёрская программа
                        </div>
                        <h1 className="hero-title reveal" style={{ fontSize: '56px' }}>
                            AI2BIZ для <span className="highlight">Партнёров</span>
                        </h1>
                        <p className="hero-subtitle-line reveal">Для Стратегов, Маркетологов, Продажников, Дизайнеров</p>
                        <p className="hero-desc reveal" style={{ maxWidth: '800px', margin: '0 auto 36px' }}>
                            Вы передаёте нам клиентов под задачи автоматизации — мы делаем продукт и делимся выручкой с вами.
                        </p>
                        <div className="hero-buttons reveal" style={{ justifyContent: 'center' }}>
                            <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer" className="btn btn-primary">
                                Обсудить партнёрство
                                <img src="/icons/CTA's/arrow.up.right.svg" alt="Arrow" className="w-5 h-5 ml-2" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
