import { useEffect } from "react";

export function PartnersTrust() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#trust .reveal');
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
        <section className="trust-section" id="trust">
            <div className="container">
                <div className="section-header reveal">
                    <p className="section-label">Гарантии</p>
                    <h2 className="section-title">Почему нам можно доверять</h2>
                </div>
                <div className="trust-grid stagger">
                    <div className="trust-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Page 2. Partnership/Section 5. Trust/О компании.svg" alt="Company" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>О компании</h4>
                            <p>15+ проектов за год. Все успешно реализованы. Работаем с крупными компаниями (Экспобанк, Deutscher Agent).</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Page 2. Partnership/Section 5. Trust/О команде.svg" alt="Team" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>О команде</h4>
                            <p>8 человек. Большинство из НИУ ВШЭ. Опыт в Яндекс, Сбер, ВК, Т-Банк.</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Page 2. Partnership/Section 5. Trust/Гарантии.svg" alt="Guarantees" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Гарантии</h4>
                            <p>Подробное ТЗ. Фиксируем сроки. Прозрачность этапов. Честность: скажем, если проект не жизнеспособен.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
