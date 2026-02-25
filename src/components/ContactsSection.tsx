import { useEffect } from "react";

export function ContactsSection() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#contacts .reveal, #contacts .reveal-scale');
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
        <section className="contacts-section" id="contacts">
            <div className="container-custom">
                <div className="contacts-cta-box reveal-scale">
                    <h2>Готовы автоматизировать бизнес?</h2>
                    <p>Напишите «Консультация» в Telegram, чтобы забронировать место на бесплатный созвон в&nbsp;течение 24&nbsp;часов</p>
                    <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className="btn-white group vibrate-btn">
                        Написать в Telegram
                        <span className="inline-block w-4 h-4 ml-2 bg-primary group-hover:bg-primary/80 transition-colors flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                    </a>
                </div>
                <div className="contacts-grid stagger">
                    <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer" className="contact-card reveal" style={{ '--i': 0 } as React.CSSProperties}>
                        <div className="contact-icon">
                            <img src="/icons/Section 9. Contacts/Telegram.svg" alt="Telegram" className="w-8 h-8" />
                        </div>
                        <div>
                            <h4>Telegram</h4><span>@mikhaildmitrenko</span>
                        </div>
                    </a>
                    <a href="https://t.me/it_ai2biz_bot" target="_blank" rel="noreferrer" className="contact-card reveal" style={{ '--i': 1 } as React.CSSProperties}>
                        <div className="contact-icon">
                            <img src="/icons/Section 9. Contacts/Телеграм-бот AI2BIZ.svg" alt="Bot" className="w-8 h-8" />
                        </div>
                        <div>
                            <h4>Телеграм-бот AI2BIZ</h4><span>@it_ai2biz_bot</span>
                        </div>
                    </a>
                    <a href="https://t.me/it_ai2biz" target="_blank" rel="noreferrer" className="contact-card reveal" style={{ '--i': 2 } as React.CSSProperties}>
                        <div className="contact-icon">
                            <img src="/icons/Section 9. Contacts/Телеграм-канал AI2BIZ.svg" alt="Channel" className="w-8 h-8" />
                        </div>
                        <div>
                            <h4>Телеграм-канал AI2BIZ</h4><span>@it_ai2biz</span>
                        </div>
                    </a>
                    <a href="mailto:contact@ai2biz.ru" className="contact-card reveal" style={{ '--i': 3 } as React.CSSProperties}>
                        <div className="contact-icon">
                            <img src="/icons/Section 9. Contacts/Почта.svg" alt="Email" className="w-8 h-8" />
                        </div>
                        <div>
                            <h4>Почта</h4><span>contact@ai2biz.ru</span>
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
}
