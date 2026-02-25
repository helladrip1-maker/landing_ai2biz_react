import { useEffect } from "react";

export function PartnersConditions() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#conditions .reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        revealElements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="conditions-section" id="conditions" style={{ padding: '100px 0', background: 'var(--section-bg)' }}>
            <div className="container">
                <div className="section-header reveal">
                    <p className="section-label">Сотрудничество</p>
                    <h2 className="section-title">Условия для партнёров</h2>
                    <p className="section-subtitle">Основные варианты работы</p>
                </div>

                <div className="partner-conditions-wrapper">
                    <div className="partner-conditions-grid">
                        <div className="partner-condition-card reveal">
                            <div className="card-icon"><span>%</span></div>
                            <div className="card-content">
                                <h3>Процент от выручки</h3>
                                <p className="main-text">Вы получаете <span className="highlight-text">30%</span> от нашей выручки по клиенту.</p>
                                <div className="card-details">
                                    <p><strong>Важно:</strong> в таком случае мы работаем с клиентом выше наших базовых цен.</p>
                                    <p>Выплаты идут с платежей клиента в течение первых трёх месяцев и/или с первого реализованного проекта.</p>
                                </div>
                            </div>
                        </div>
                        <div className="partner-condition-card reveal">
                            <div className="card-icon">
                                <span className="inline-block w-8 h-8 bg-current flex-shrink-0" style={{ maskImage: "url('/icons/Section 1. Hero/Окупаемость.svg')", WebkitMaskImage: "url('/icons/Section 1. Hero/Окупаемость.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                            </div>
                            <div className="card-content">
                                <h3>Наценка партнёра</h3>
                                <ul className="main-list">
                                    <li>• В КП указаны наши ориентировочные цены</li>
                                    <li>• Вы называете клиенту свою цену выше нашей – без ограничений</li>
                                    <li>• Разницу между вашей ценой и нашей делим <span className="highlight-text">50 на 50</span></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="partner-important-banner reveal">
                        <p><strong>Важно:</strong> Мы берём на себя разработку, доведение проекта до результата, переговоры с клиентом под ключ.<br />Мы не выходим к клиенту в обход партнёра – формат взаимодействия и разделение ролей фиксируем заранее.</p>
                        <h4 className="extra-note">Возможны и другие условия по договорённости</h4>
                    </div>
                </div>
            </div>
        </section>
    );
}
