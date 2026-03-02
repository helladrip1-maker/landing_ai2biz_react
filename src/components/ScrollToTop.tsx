import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // If there is no hash (like #cases), scroll to the top of the page
        if (!hash) {
            window.scrollTo(0, 0);
        } else {
            // If there is a hash, let the browser handle it (or use custom smooth scroll logic)
            const element = document.getElementById(hash.substring(1));
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [pathname, hash]);

    return null;
}
