import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export function PartnersHeader() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    }, [isMenuOpen]);

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        const href = e.currentTarget.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            setIsMenuOpen(false);
            const targetId = href.replace('#', '');
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                const headerOffset = 80;
                const elementPosition = targetEl.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        } else {
            setIsMenuOpen(false);
        }
    };

    return (
        <>
            <header className={`header ${isScrolled ? 'scrolled' : ''}`} id="header">
                <div className="container">
                    <Link to="/" className="logo">AI2BIZ</Link>
                    <nav className="nav">
                        <Link to="/" className="nav-link" onClick={handleLinkClick}>На главную</Link>
                        <a href="#who" className="nav-link" onClick={handleLinkClick}>Кому подходит</a>
                        <a href="#conditions" className="nav-link" onClick={handleLinkClick}>Условия</a>
                        <a href="#contacts" className="nav-link" onClick={handleLinkClick}>Контакты</a>
                    </nav>
                    <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer" className="header-cta">
                        Стать партнером
                        <img src="/icons/CTA's/arrow.up.right.svg" alt="Arrow" className="w-5 h-5 ml-2" />
                    </a>
                    <div className={`burger ${isMenuOpen ? 'active' : ''}`} id="burger" onClick={toggleMenu}>
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <div className={`mobile-menu ${isMenuOpen ? 'active' : ''}`} id="mobileMenu">
                <Link to="/" className="mobile-link" onClick={handleLinkClick}>На главную</Link>
                <a href="#who" className="mobile-link" onClick={handleLinkClick}>Кому подходит</a>
                <a href="#conditions" className="mobile-link" onClick={handleLinkClick}>Условия</a>
                <a href="#contacts" className="mobile-link" onClick={handleLinkClick}>Контакты</a>
                <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                    Стать партнером
                    <img src="/icons/CTA's/arrow.up.right.svg" alt="Arrow" className="w-5 h-5 ml-2" />
                </a>
            </div>
        </>
    );
}
