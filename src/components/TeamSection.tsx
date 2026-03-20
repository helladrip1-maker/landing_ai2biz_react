import { useEffect } from "react";

export function TeamSection() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#team .reveal-left, #team .reveal-right');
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
        <section className="team-section" id="team">
            <div className="container-custom">
                <div className="section-header reveal">
                    <p className="section-label">Команда</p>
                    <h2 className="section-title">Кто стоит за AI2BIZ</h2>
                </div>
                <div className="team-content">
                    <div className="team-info reveal-left">
                        <h3>Выпускники и студенты НИУ ВШЭ</h3>
                        <p>Наша команда — это выпускники и студенты Национального исследовательского университета «Высшая школа экономики» с опытом работы в ведущих IT-компаниях России.</p>
                        <p>Мы объединяем экспертизу в разработке, дизайне, маркетинге и бизнес-аналитике для создания комплексных решений.</p>
                        <div className="team-logos">
                            <div className="team-logo-tag">🏛 НИУ ВШЭ</div>
                            <div className="team-logo-tag">Яндекс</div>
                            <div className="team-logo-tag">Сбер</div>
                            <div className="team-logo-tag">ВКонтакте</div>
                            <div className="team-logo-tag">Т-Банк</div>
                        </div>
                    </div>
                    <div className="team-visual reveal-right stagger">
                        <div className="team-member" style={{ '--i': 0 } as React.CSSProperties}>
                            <div className="avatar"><img src="/team/Mikhail.jpg" alt="Михаил" /></div>
                            <h4>Михаил</h4><span>Основатель</span>
                        </div>
                        <div className="team-member" style={{ '--i': 1 } as React.CSSProperties}>
                            <div className="avatar"><img src="/team/Nikita.jpg" alt="Никита" /></div>
                            <h4>Никита</h4><span>Аналитик</span>
                        </div>
                        <div className="team-member" style={{ '--i': 2 } as React.CSSProperties}>
                            <div className="avatar"><img src="/team/Kirill.jpg" alt="Кирилл" /></div>
                            <h4>Кирилл</h4><span>Тимлид разработки</span>
                        </div>
                        <div className="team-member" style={{ '--i': 3 } as React.CSSProperties}>
                            <div className="avatar">
                                <img
                                    src="/team/Grigorii2.JPG"
                                    alt="Григорий"
                                    style={{ transform: 'scale(1.42)', objectPosition: 'center 18%' }}
                                />
                            </div>
                            <h4>Григорий</h4><span>Маркетинг</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
