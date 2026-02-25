import { useEffect, useState } from "react";
import { useAnimatedCounter } from "../hooks/useAnimatedCounter";

export function CasesSection() {
    const { value: stat1, startAnimation: startStat1 } = useAnimatedCounter(147, false, '+', '%');
    const { value: stat2, startAnimation: startStat2 } = useAnimatedCounter(250, false, '+', '%');
    const { value: stat3, startAnimation: startStat3 } = useAnimatedCounter(80, false, '', '%');
    const { value: stat4, startAnimation: startStat4 } = useAnimatedCounter(5, false, '', ' ч/в день');

    useEffect(() => {
        // Reveal Observer for stats
        const statsRow = document.querySelector('.stats-row');
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                startStat1();
                startStat2();
                startStat3();
                startStat4();
                statsObserver.disconnect();
            }
        }, { threshold: 0.5 });

        if (statsRow) statsObserver.observe(statsRow);

        // General Reveal Observer
        const revealElements = document.querySelectorAll('#cases .reveal, #cases .reveal-scale');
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

        return () => {
            statsObserver.disconnect();
            revealObserver.disconnect();
        };
    }, [startStat1, startStat2, startStat3, startStat4]);

    // Handle Case Slider
    const [currentSlide, setCurrentSlide] = useState(0);
    const totalSlides = 4;

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

    const getTrackTransform = () => {
        return `translateX(-${currentSlide * 100}%)`;
    };

    return (
        <section className="cases-section" id="cases">
            <div className="container-custom">
                <div className="section-header reveal">
                    <p className="section-label">Результаты</p>
                    <h2 className="section-title">Результаты наших клиентов в цифрах</h2>
                </div>
                <div className="stats-row stagger">
                    <div className="stat-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="stat-num">{stat1}</div>
                        <div className="stat-label">Заявок в день</div>
                    </div>
                    <div className="stat-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="stat-num">{stat2}</div>
                        <div className="stat-label">Квалифицированных лидов</div>
                    </div>
                    <div className="stat-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="stat-num">{stat3}</div>
                        <div className="stat-label">Снижение времени на ручной труд</div>
                    </div>
                    <div className="stat-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                        <div className="stat-num">{stat4}</div>
                        <div className="stat-label">Экономия времени одного сотрудника</div>
                    </div>
                </div>
                <div className="case-slider reveal-scale">
                    <div className="case-track" style={{ transform: getTrackTransform() }}>
                        {/* Case 1 */}
                        <div className="case-card">
                            <div className="case-card-inner">
                                <div className="case-info">
                                    <h3>Deutscher Agent — Автоворонка</h3>
                                    <p>Разработали бот-автоворонку для компании по релокации в Германию. Бот квалифицирует лидов, прогревает и доводит до консультации, добавляя всех квалифицированных лидов в CRM.</p>
                                    <div className="case-metrics">
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 1/person.crop.circle.badge.checkmark.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 1/person.crop.circle.badge.checkmark.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Заявки выросли в 2.5 раза</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 1/Доля квала +17 п.п..svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 1/Доля квала +17 п.п..svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Доля квала +17 п.п.</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 1/Окупаемость — 2 недели.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 1/Окупаемость — 2 недели.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Окупаемость — 2 недели</span>
                                        </div>
                                    </div>
                                    <a href="https://t.me/Deutscher_Agent_bot" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group" style={{ marginTop: '20px' }}>Посмотреть бота <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                                </div>
                                <div className="case-visual">
                                    <img src="/Cases/Case%201%20Deutscher.png" alt="Deutscher Agent Case" className="case-img" />
                                </div>
                            </div>
                        </div>
                        {/* Case 2 (formerly Case 3) */}
                        <div className="case-card">
                            <div className="case-card-inner">
                                <div className="case-info">
                                    <h3>Спецпроект для Экспобанка</h3>
                                    <p>Разработали сайт со сложной механикой розыгрыша для внутренней лотереи на 1000 сотрудников Экспобанка.</p>
                                    <div className="case-metrics">
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/case 2/Реализация за 2 недели.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/case 2/Реализация за 2 недели.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Сложная механика розыгрыша</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/case 2/hare.circle.fill.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/case 2/hare.circle.fill.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Реализация за 2 недели</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="case-visual">
                                    <img src="/Cases/Case%204%20Expo.png" alt="Expobank Case" className="case-img" />
                                </div>
                            </div>
                        </div>
                        {/* Case 3 (formerly Case 2) */}
                        <div className="case-card">
                            <div className="case-card-inner">
                                <div className="case-info">
                                    <h3>ИИ для Deutscher Agent</h3>
                                    <p>Составили базу знаний и обучили искусственный интеллект для ответов подписчикам в комментариях Telegram-канала. Бот отвечает 24/7, а сложные вопросы передаёт оператору.</p>
                                    <div className="case-metrics">
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 3/Минус 5 часов рутины в день.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 3/Минус 5 часов рутины в день.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Минус 5 часов рутины в день</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 3/Ответы клиентам 24:7.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 3/Ответы клиентам 24:7.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Ответы клиентам 24/7</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 3/Сложные вопросы → человеку.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 3/Сложные вопросы → человеку.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Сложные вопросы → человеку</span>
                                        </div>
                                    </div>
                                    <a href="https://t.me/deutscheragent_consult" target="_blank" rel="noreferrer" className="btn btn-outline btn-sm group" style={{ marginTop: '20px' }}>Открыть канал <span className="inline-block w-5 h-5 ml-2 bg-primary group-hover:bg-white transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></a>
                                </div>
                                <div className="case-visual">
                                    <img src="/Cases/Case%202%20chatbot.png" alt="Deutscher Agent Chatbot Case" className="case-img" />
                                </div>
                            </div>
                        </div>
                        {/* Case 4 */}
                        <div className="case-card">
                            <div className="case-card-inner">
                                <div className="case-info">
                                    <h3>Автоматическая сортировка писем</h3>
                                    <p>Внедрили ИИ-систему для автоматической сортировки и обработки входящих писем от немецких работодателей.</p>
                                    <div className="case-metrics">
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 4/Автоматическая сортировка 5000 писем в день.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 4/Автоматическая сортировка 5000 писем в день.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Автоматическая сортировка 5000 писем в день</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 4/Снижение затрат времени сотрудника на 80%25.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 4/Снижение затрат времени сотрудника на 80%25.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Снижение затрат времени сотрудника на 80%</span>
                                        </div>
                                        <div className="case-metric">
                                            <div className="metric-icon"><span className="inline-block w-full h-full bg-accent flex-shrink-0" style={{ maskImage: "url('/icons/Section 4. results:cases/Case 4/Окупаемость — меньше недели.svg')", WebkitMaskImage: "url('/icons/Section 4. results:cases/Case 4/Окупаемость — меньше недели.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span></div><span>Окупаемость — меньше недели</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="case-visual">
                                    <img src="/Cases/Case%203%20letters.png" alt="Email Sorting Case" className="case-img" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="slider-controls">
                        <button className="slider-btn group" onClick={prevSlide} aria-label="Previous">
                            <span className="inline-block w-5 h-5 bg-primary group-hover:bg-white transition-colors" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center", transform: 'rotate(-135deg)' }}></span>
                        </button>
                        <div className="slider-dots">
                            {Array.from({ length: totalSlides }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`slider-dot ${currentSlide === idx ? 'active' : ''}`}
                                    onClick={() => setCurrentSlide(idx)}
                                />
                            ))}
                        </div>
                        <button className="slider-btn group" onClick={nextSlide} aria-label="Next">
                            <span className="inline-block w-5 h-5 bg-primary group-hover:bg-white transition-colors" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center", transform: 'rotate(45deg)' }}></span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
