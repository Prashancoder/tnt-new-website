'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    T&T Realty
                </Link>

                <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ''}`}>
                    <Link href="/" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Home</Link>
                    <Link href="/about-us" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>About Us</Link>
                    <Link href="/services" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Services</Link>
                    <Link href="/properties" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Properties</Link>
                    <Link href="/contact" className={styles.navLink} onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    <Link href="/book-consultation" className={`${styles.ctaButton} ${styles.mobileOnly}`} onClick={() => setIsMenuOpen(false)}>
                        Book Consultation
                    </Link>
                </nav>

                <div className={styles.actions}>
                    <Link href="/book-consultation" className={`${styles.ctaButton} ${styles.desktopOnly}`}>
                        Book Consultation
                    </Link>
                    <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </header>
    );
}
