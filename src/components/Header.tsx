import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [hideHeaderVibration, setHideHeaderVibration] = useState(false);
    const location = useLocation();
    const isMainPage = location.pathname === '/';

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        // A more robust way to track if ANY is visible:
        const visibleSections = new Set<Element>();
        const robustObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    visibleSections.add(entry.target);
                } else {
                    visibleSections.delete(entry.target);
                }
            });
            setHideHeaderVibration(visibleSections.size > 0);
        }, { threshold: 0.1 });

        const startSection = document.getElementById('start');
        const contactsSection = document.getElementById('contacts');

        if (startSection) robustObserver.observe(startSection);
        if (contactsSection) robustObserver.observe(contactsSection);

        return () => robustObserver.disconnect();
    }, [location]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    }, [isMenuOpen]);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const navLinks = [
        { href: '/#services', label: 'Услуги', isHash: true },
        { href: '/#cases', label: 'Кейсы', isHash: true },
        { href: '/#process', label: 'Как работаем', isHash: true },
        { href: '/#team', label: 'Команда', isHash: true },
        { href: '/partners', label: 'Партнёрка', isHash: false },
        { href: '/#contacts', label: 'Контакты', isHash: true },
    ];

    const ctaClass = `header-cta hidden md:inline-flex group ${hideHeaderVibration ? '' : 'vibrate-btn'}`;
    const mobileCtaClass = `btn btn-primary mt-4 group ${hideHeaderVibration ? '' : 'vibrate-btn'}`;

    return (
        <>
            <header className={`header ${isScrolled ? 'scrolled' : ''}`} id="header">
                <div className="container-custom flex items-center justify-between w-full h-full">
                    <Link to="/" className="logo">AI2BIZ</Link>

                    <nav className="nav hidden md:flex items-center gap-[32px]">
                        {navLinks.map((link) => (
                            link.isHash && isMainPage ? (
                                <a key={link.href} href={link.href.replace('/', '')} className="nav-link">
                                    {link.label}
                                </a>
                            ) : (
                                <Link key={link.href} to={link.href} className="nav-link" onClick={closeMenu}>
                                    {link.label}
                                </Link>
                            )
                        ))}
                    </nav>

                    <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className={ctaClass}>
                        Записаться на созвон
                        <span className="inline-block w-4 h-4 ml-2 bg-white group-hover:translate-x-0.5 transition-transform flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/pointer.arrow.ipad.rays.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/pointer.arrow.ipad.rays.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                    </a>

                    <div className={`burger md:hidden ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu} id="burger">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <div className={`fixed inset-0 w-full h-screen bg-white/90 backdrop-blur-xl z-[999] flex flex-col justify-center items-center gap-8 transition-all duration-300 md:hidden ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} id="mobileMenu">
                {navLinks.map((link) => (
                    link.isHash && isMainPage ? (
                        <a key={link.href} href={link.href.replace('/', '')} className="text-2xl font-semibold text-text-primary hover:text-primary transition-colors" onClick={closeMenu}>
                            {link.label}
                        </a>
                    ) : (
                        <Link key={link.href} to={link.href} className="text-2xl font-semibold text-text-primary hover:text-primary transition-colors" onClick={closeMenu}>
                            {link.label}
                        </Link>
                    )
                ))}
                <a href="https://t.me/it_ai2biz_bot?start=consult" target="_blank" rel="noreferrer" className={mobileCtaClass} onClick={closeMenu}>
                    Написать в Telegram
                    <span className="inline-block w-4 h-4 ml-2 bg-white group-hover:translate-x-0.5 transition-transform flex-shrink-0" style={{ maskImage: "url('/icons/CTA\\'s/pointer.arrow.ipad.rays.svg')", WebkitMaskImage: "url('/icons/CTA\\'s/pointer.arrow.ipad.rays.svg')", maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}></span>
                </a>
            </div>
        </>
    );
}
