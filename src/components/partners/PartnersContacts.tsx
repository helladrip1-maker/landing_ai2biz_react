import { useEffect } from "react";
import { Link } from "react-router-dom";

export function PartnersContacts() {
    useEffect(() => {
        const revealElements = document.querySelectorAll('#contacts .reveal-scale');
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
        <section className="contacts-section" id="contacts">
            <div className="container">
                <div className="contacts-cta-box reveal-scale">
                    <h2>Свяжитесь с нами!</h2>
                    <p>Напишите нам в Telegram, и мы обсудим условия сотрудничества</p>
                    <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer" className="btn btn-primary group" style={{ background: 'white', color: 'var(--primary)', border: 'none' }}>
                        Написать @mikhaildmitrenko
                        <span className="inline-block w-4 h-4 ml-2 bg-current flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/pointer.arrow.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                    </a>
                </div>

                <div style={{ textAlign: 'center', marginTop: '40px' }}>
                    <Link to="/" onClick={() => window.scrollTo(0, 0)} className="btn btn-outline group" style={{ background: 'white', color: 'var(--text)' }}>
                        <span className="inline-block w-4 h-4 mr-2 bg-current flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/arrow.up.right.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center", transform: 'rotate(225deg)' }}></span>
                        Вернуться на главную
                    </Link>
                </div>
            </div>
        </section>
    );
}
