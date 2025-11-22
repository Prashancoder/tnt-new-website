import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    Your Trusted Partner for Buying, Selling & Investing in Premium Properties
                </h1>
                <p className={styles.subtitle}>
                    Experience the finest real estate services across Delhi NCR & Beyond.
                </p>
                <div className={styles.actions}>
                    <Link href="/book-consultation" className={styles.primaryBtn}>
                        Book a Consultation
                    </Link>
                    <Link href="/properties" className={styles.secondaryBtn}>
                        Explore Properties
                    </Link>
                </div>
            </div>
        </section>
    );
}
