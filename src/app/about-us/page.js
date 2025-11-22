import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function AboutUs() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>About T&T Realty</h1>
                        <p className={styles.subtitle}>Building Trust, Delivering Excellence Since 2010.</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.grid}>
                            <div className={styles.content}>
                                <h2>Our Story</h2>
                                <p>
                                    Founded in 2010, T&T Realty has grown from a boutique agency to a premier real estate consultancy in Delhi NCR.
                                    Our journey is defined by a relentless commitment to client satisfaction and a deep understanding of the local market.
                                </p>
                                <p>
                                    We believe that real estate is not just about transactions; it's about building lasting relationships and helping our clients achieve their dreams.
                                </p>
                            </div>
                            <div className={styles.imageWrapper}>
                                <img
                                    src="https://images.unsplash.com/photo-1560518883-3d1312f9c1be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                    alt="T&T Realty Office"
                                    className={styles.image}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className={`${styles.section} ${styles.bgSurface}`}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitle}>Our Mission & Values</h2>
                        <div className={styles.valuesGrid}>
                            <div className={styles.valueCard}>
                                <h3>Integrity</h3>
                                <p>We conduct our business with the highest ethical standards, ensuring transparency in every deal.</p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3>Excellence</h3>
                                <p>We strive for perfection in everything we do, from property curation to client service.</p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3>Client-Centric</h3>
                                <p>Our clients are at the heart of our business. We listen, understand, and deliver tailored solutions.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <h2 className={styles.sectionTitle}>Meet Our Team</h2>
                        <div className={styles.teamGrid}>
                            {[1, 2, 3].map((i) => (
                                <div key={i} className={styles.teamCard}>
                                    <div className={styles.memberImage}>
                                        <img
                                            src={`https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80`}
                                            alt="Team Member"
                                        />
                                    </div>
                                    <h3>John Doe</h3>
                                    <p className={styles.role}>Senior Consultant</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
