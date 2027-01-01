import { useState, useEffect } from 'react';
import './ScrollToTop.css';

/**
 * Displays a button that returns the user to the top of the page.
 */
export default function ScrollToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsVisible(window.scrollY > 300);
        };

        handleScroll();

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        document.querySelector('.app-header button:not(:disabled)')
            ?.focus({ preventScroll: true });

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                ? 'auto'
                : 'smooth'
        });
    };

    if (!isVisible) return null;

    return (
        <button
            type="button"
            className="btn btn-primary scroll-to-top"
            onClick={scrollToTop}
            aria-label="Till toppen"
            title="Till toppen"
        >
            <span aria-hidden="true">↑</span>
        </button>
    );
}