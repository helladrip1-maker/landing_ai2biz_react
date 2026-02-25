import { Link } from "react-router-dom";

export function PartnersFooter() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <div className="logo">AI2BIZ</div>
                        <p>ИИ и ТГ-боты под ключ от команды выпускников ВШЭ: антикризисная автоматизация, которая убирает до 90% операционки и начинает окупаться уже через 2 недели</p>
                    </div>
                    <div className="footer-links">
                        <h4>Навигация</h4>
                        <Link to="/">Услуги</Link>
                        <Link to="/#cases">Кейсы</Link>
                        <Link to="/#process">Как работаем</Link>
                        <Link to="/partners">Партнерская программа</Link>
                    </div>
                    <div className="footer-links">
                        <h4>Контакты</h4>
                        <a href="https://t.me/mikhaildmitrenko" target="_blank" rel="noreferrer">Telegram</a>
                        <a href="mailto:ai2bizcompany@gmail.com">ai2bizcompany@gmail.com</a>
                        <a href="https://t.me/it_ai2biz" target="_blank" rel="noreferrer">TG-канал @it_ai2biz</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>© 2026 AI2BIZ. Все права защищены.</span>
                    <Link to="/partners" className="footer-link">Партнёрская программа</Link>
                </div>
            </div>
        </footer>
    );
}
