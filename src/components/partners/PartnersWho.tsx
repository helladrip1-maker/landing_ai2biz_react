import { useEffect } from "react";

export function PartnersWho() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#who .reveal');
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
        <section className="who-section" id="who">
            <div className="container">
                <div className="section-header reveal">
                    <p className="section-label">Партнеры</p>
                    <h2 className="section-title">Кому подходит партнёрство с AI2BIZ</h2>
                </div>
                <div className="who-grid stagger">
                    <div className="who-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/Page 2. Partnership/section 2/Маркетинговые агентства – лидогенераторы.svg" alt="Marketing" className="w-10 h-10" />
                        </div>
                        <h3>Маркетинговые агентства – лидогенераторы</h3>
                        <p>Таргетологи, контекстники, SMM-агентства. Увеличиваем эффективность рекламных кампаний за счёт автоворонок и ИИ.</p>
                    </div>
                    <div className="who-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/Page 2. Partnership/section 2/Консультанты по продажам и CRM.svg" alt="CRM" className="w-10 h-10" />
                        </div>
                        <h3>Консультанты по продажам и CRM</h3>
                        <p>Наводим порядок в CRM, автоматизируем воронку и повышаем эффективность ваших решений в разы.</p>
                    </div>
                    <div className="who-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/Page 2. Partnership/section 2/Агентства по упаковке и продакшену.svg" alt="Design" className="w-10 h-10" />
                        </div>
                        <h3>Агентства по упаковке и продакшену</h3>
                        <p>Стратеги и дизайнеры. Снимаем ваши барьеры в реализации технически сложных проектов.</p>
                    </div>
                    <div className="who-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/Page 2. Partnership/section 2/Консультанты по эффективности.svg" alt="Efficiency" className="w-10 h-10" />
                        </div>
                        <h3>Консультанты по эффективности</h3>
                        <p>Поможем усилить ваши предложения автоматизацией бизнес-процессов под ключ.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
