import { useEffect } from "react";

export function WhoSection() {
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
            <div className="container-custom">
                <div className="section-header reveal">
                    <p className="section-label">Кому подходим</p>
                    <h2 className="section-title">Решаем задачи малого и среднего бизнеса</h2>
                    <p className="section-subtitle nowrap-desktop">Помогаем компаниям автоматизировать процессы и увеличить прибыль</p>
                </div>
                <div className="who-grid stagger">
                    <div className="who-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/section 2/B2C со стабильным потоком заявок.svg" alt="B2C" className="w-8 h-8 flex-shrink-0" />
                        </div>
                        <h3>B2C со стабильным потоком заявок</h3>
                        <p>Компании с 100+ заявками в месяц, у которых проблемы с конверсиями, неквалифицированными лидами и завалами в CRM</p>
                    </div>

                    <div className="who-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/section 2/Компании с рутиной.svg" alt="Routine" className="w-8 h-8 flex-shrink-0" />
                        </div>
                        <h3>Компании с рутиной</h3>
                        <p>Бизнесы, которые тратят часы на ручные повторяющиеся задачи: обработку заявок, ответы клиентам, ведение отчётности</p>
                    </div>

                    <div className="who-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/section 2/Слабая отчётность.svg" alt="Reporting" className="w-8 h-8 flex-shrink-0" />
                        </div>
                        <h3>Слабая отчётность</h3>
                        <p>Компании со слабой отчётностью и контролем — внедряем автоматические дашборды и уведомления</p>
                    </div>

                    <div className="who-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                        <div className="icon-wrap">
                            <img src="/icons/section 2/Стартапы и MVP.svg" alt="MVP" className="w-8 h-8 flex-shrink-0" />
                        </div>
                        <h3>Стартапы и MVP</h3>
                        <p>Стартапы и компании, которым нужно быстро сделать MVP или сайт со сложными механиками</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
