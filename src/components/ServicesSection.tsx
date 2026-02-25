import { useEffect, useState, useRef } from "react";

export function ServicesSection() {
    const [isTyped, setIsTyped] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const revealElements = document.querySelectorAll('#services .reveal:not(.typewriter-target)');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target.classList.contains('section-header')) {
                        setIsTyped(true);
                        entry.target.classList.add('visible');
                    } else {
                        const el = entry.target as HTMLElement;
                        const i = getComputedStyle(el).getPropertyValue('--i');
                        if (i) {
                            el.style.transitionDelay = `${parseInt(i) * 120}ms`;
                        }
                        el.classList.add('visible');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => observer.observe(el));
        if (sectionRef.current) {
            const header = sectionRef.current.querySelector('.section-header');
            if (header) observer.observe(header);
        }

        return () => observer.disconnect();
    }, []);

    const renderTypewritten = (text: string, baseDelay: number) => {
        return text.split('').map((char, index) => (
            <span
                key={index}
                className={`char ${isTyped ? 'char-visible' : ''}`}
                style={{ transitionDelay: `${baseDelay + index * 30}ms` }}
            >
                {char}
            </span>
        ));
    };

    return (
        <section className="services-section" id="services" ref={sectionRef}>
            <div className="container-custom">
                <div className="section-header reveal typewriter-target">
                    <p className="section-label">
                        {renderTypewritten("Услуги", 0)}
                    </p>
                    <h2 className="section-title">
                        {renderTypewritten("5 направлений ", 400)}
                        <br className="md:hidden" />
                        {renderTypewritten("автоматизации", 400 + 14 * 30)}
                    </h2>
                    <p className="section-subtitle">
                        {renderTypewritten("Комплексные решения для роста вашего бизнеса", 1200)}
                    </p>
                </div>
                <div className="services-grid stagger">
                    <div className="service-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <span className="badge-label">Основное</span>
                        <div className="service-icon">
                            <img src="/icons/section-3/bot-avtovoronka-v-telegram.svg" alt="Bot" className="w-10 h-10" />
                        </div>
                        <h3>Бот-автоворонка в Telegram</h3>
                        <p className="who-fits">Для B2C</p>
                        <p>Автоматическая квалификация лидов, прогрев и доведение до покупки через чат-бота в Telegram</p>
                        <div className="service-footer">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group">Обсудить
                                <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                        </div>
                    </div>
                    <div className="service-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <span className="badge-label">Основное</span>
                        <div className="service-icon">
                            <img src="/icons/section-3/ii-dlya-obshcheniya-s-klientami.svg" alt="AI" className="w-10 h-10" />
                        </div>
                        <h3>ИИ для общения с клиентами</h3>
                        <p className="who-fits">Для любого бизнеса</p>
                        <p>Настройка искусственного интеллекта для автоматических ответов клиентам 24/7 со сложными сценариями</p>
                        <div className="service-footer">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group">Обсудить
                                <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                        </div>
                    </div>
                    <div className="service-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <span className="badge-label">Основное</span>
                        <div className="service-icon">
                            <img src="/icons/section-3/avtomatizatsiya-biznes-protsessov.svg" alt="Automation" className="w-10 h-10" />
                        </div>
                        <h3>Автоматизация бизнес-процессов</h3>
                        <p className="who-fits">Для внутренних задач</p>
                        <p>Telegram-бот для автоматизации внутренних бизнес-процессов: сортировка и фильтрация, задачи, отчёты, уведомления</p>
                        <div className="service-footer">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group">Обсудить
                                <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                        </div>
                    </div>
                </div>
                <div className="services-extra stagger">
                    <div className="service-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <span className="badge-label">Дополнительно</span>
                        <div className="service-icon">
                            <img src="/icons/section-3/mvp-dlya-startapov.svg" alt="MVP" className="w-7 h-7" />
                        </div>
                        <h3>MVP для стартапов</h3>
                        <p>Быстрая разработка минимально жизнеспособного продукта с фокусом на ключевые функции</p>
                        <div className="service-footer">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group">Обсудить
                                <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                        </div>
                    </div>
                    <div className="service-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <span className="badge-label">Дополнительно</span>
                        <div className="service-icon">
                            <img src="/icons/section-3/slozhnye-saity-i-spetsproekty.svg" alt="Web" className="w-10 h-10" />
                        </div>
                        <h3>Сложные сайты и спецпроекты</h3>
                        <p>Технически сложные сайты и спецпроекты с нестандартными механиками</p>
                        <div className="service-footer">
                            <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group">Обсудить
                                <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
