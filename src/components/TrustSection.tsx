import { useEffect } from "react";

export function TrustSection() {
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
            <div className="container-custom">
                <div className="section-header reveal">
                    <p className="section-label">Почему мы</p>
                    <h2 className="section-title">Нам можно доверять</h2>
                </div>
                <div className="trust-grid stagger">
                    <div className="trust-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/15+ реализованных проектов.svg" alt="Projects" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>15+ реализованных проектов</h4>
                            <p>Опыт в различных отраслях и нишах</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/Экспобанк и Deutscher Agent.svg" alt="Clients" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Экспобанк и Deutscher Agent</h4>
                            <p>Работаем с крупным бизнесом и успешными компаниями</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/Команда из 8 человек.svg" alt="Team" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Команда из 8 человек</h4>
                            <p>Полный цикл разработки внутри команды</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/Прозрачность договор и сроки.svg" alt="Contract" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Прозрачность: договор и сроки</h4>
                            <p>Фиксированные сроки и прозрачность всех этапов разработки</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 4 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/Детализация ТЗ.svg" alt="TZ" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Детализация ТЗ</h4>
                            <p>Подробное техническое задание без «серых зон»</p>
                        </div>
                    </div>
                    <div className="trust-card reveal" style={{ '--i': 5 } as React.CSSProperties}>
                        <div className="trust-icon">
                            <img src="/icons/Section 7. Trust/Понятный язык.svg" alt="Language" className="w-10 h-10" />
                        </div>
                        <div>
                            <h4>Понятный язык</h4>
                            <p>Объясняем всё простым языком без технического жаргона</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
