import { useEffect } from "react";

export function StartSection() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#start .reveal-left, #start .reveal-right');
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
        <section className="start-section" id="start">
            <div className="container-custom">
                <div className="start-content">
                    <div className="reveal-left">
                        <p className="section-label">Начало работы</p>
                        <h2 className="section-title">Что нужно для&nbsp;начала</h2>
                        <div className="start-steps">
                            <div className="start-step">
                                <div className="step-icon">
                                    <span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/section-6-how-to-start/napishite-konsultatsiya.svg')", WebkitMaskImage: "url('/icons/section-6-how-to-start/napishite-konsultatsiya.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                                </div>
                                <div>
                                    <h4>Напишите «Консультация»</h4>
                                    <p>В Telegram @it_ai2biz_bot — и мы начнём</p>
                                </div>
                            </div>
                            <div className="start-step">
                                <div className="step-icon">
                                    <span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/section-6-how-to-start/besplatnaya-diagnostika.svg')", WebkitMaskImage: "url('/icons/section-6-how-to-start/besplatnaya-diagnostika.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                                </div>
                                <div>
                                    <h4>Бесплатная диагностика</h4>
                                    <p>Разберём вашу ситуацию и предложим решение</p>
                                </div>
                            </div>
                            <div className="start-step">
                                <div className="step-icon">
                                    <span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/section-6-how-to-start/sroki-i-stoimost.svg')", WebkitMaskImage: "url('/icons/section-6-how-to-start/sroki-i-stoimost.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                                </div>
                                <div>
                                    <h4>Сроки и стоимость</h4>
                                    <p>Получите точные сроки и стоимость в течение 24 часов</p>
                                </div>
                            </div>
                            <div className="start-step">
                                <div className="step-icon">
                                    <span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/section-6-how-to-start/my-sami-pishem-tz.svg')", WebkitMaskImage: "url('/icons/section-6-how-to-start/my-sami-pishem-tz.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                                </div>
                                <div>
                                    <h4>Мы сами пишем ТЗ</h4>
                                    <p>Вам не нужно разбираться в технических деталях</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="start-visual reveal-right">
                        <h3>Готовы начать?</h3>
                        <p>Напишите «Консультация» в Telegram, чтобы забронировать место на бесплатный созвон в&nbsp;течение 24&nbsp;часов</p>
                        <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn-white group vibrate-btn">
                            Написать в Telegram
                            <span className="inline-block w-4 h-4 ml-2 bg-primary group-hover:bg-primary/80 transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
