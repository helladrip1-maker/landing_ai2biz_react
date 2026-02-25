import { useEffect } from "react";
import { FloatingProcessIcon } from "./FloatingProcessIcon";

export function ProcessSection() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#process .reveal');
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

        return () => {
            observer.disconnect();
        };
    }, []);

    const steps = [
        { title: "Знакомство и диагностика", desc: "Бесплатная 30-минутная консультация, разбор вашей ситуации" },
        { title: "Анализ бизнес-процессов", desc: "Изучаем вашу воронку продаж, CRM, точки потери клиентов" },
        { title: "Формирование ТЗ", desc: "Составляем детальное техническое задание с описанием всех сценариев" },
        { title: "Согласование и договор", desc: "Прозрачный договор с фиксированными сроками" },
        { title: "Разработка", desc: "Создаём бота / ИИ-систему / сайт" },
        { title: "Тестирование", desc: "Тщательная проверка всех сценариев, нагрузочное тестирование" },
        { title: "Запуск", desc: "Деплой в продакшн, настройка мониторинга и аналитики" },
        { title: "Обучение", desc: "Обучаем вашу команду работе с инструментами и дашбордами" },
        { title: "Поддержка", desc: "Техническая поддержка и развитие проекта после запуска" }
    ];

    return (
        <section className="process-section" id="process">
            <div className="container-custom">
                <div className="section-header reveal">
                    <p className="section-label">Процесс</p>
                    <h2 className="section-title">Как проходит работа</h2>
                    <p className="section-subtitle">9 простых шагов от идеи до результата</p>
                </div>

                <div className="timeline">
                    <div className="timeline-items">
                        {steps.map((step, index) => {
                            const stepNumber = index + 1;
                            const side = stepNumber % 2 !== 0 ? 'left' : 'right';
                            const iconSide = side === 'left' ? 'right' : 'left';

                            return (
                                <div
                                    key={index}
                                    className="timeline-item reveal"
                                    style={{ '--i': index } as React.CSSProperties}
                                >
                                    <div className="timeline-num">{stepNumber}</div>
                                    <div className="timeline-content">
                                        <h3>{step.title}</h3>
                                        <p>{step.desc}</p>
                                    </div>
                                    <FloatingProcessIcon index={stepNumber} side={iconSide} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
