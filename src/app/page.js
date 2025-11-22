import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Hero from '@/components/Hero/Hero';
import PropertyCard from '@/components/PropertyCard/PropertyCard';
import Link from 'next/link';
import styles from './page.module.css';

// Mock Data
const FEATURED_PROPERTIES = [
    {
        id: 1,
        title: 'Luxury Villa in South Delhi',
        slug: 'luxury-villa-south-delhi',
        price: '₹ 12.5 Cr',
        location: 'Vasant Vihar, New Delhi',
        type: 'Sale',
        beds: 5,
        baths: 6,
        area: 4500,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1771&q=80',
    },
    {
        id: 2,
        title: 'Premium Apartment in Gurgaon',
        slug: 'premium-apartment-gurgaon',
        price: '₹ 4.2 Cr',
        location: 'Golf Course Road, Gurgaon',
        type: 'Sale',
        beds: 3,
        baths: 3,
        area: 2200,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80',
    },
    {
        id: 3,
        title: 'Commercial Office Space',
        slug: 'commercial-office-noida',
        price: '₹ 85,000/mo',
        location: 'Sector 62, Noida',
        type: 'Rent',
        beds: 0,
        baths: 2,
        area: 1500,
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1769&q=80',
    },
];

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Featured Properties</h2>
                            <Link href="/properties" className={styles.viewAll}>View All Properties &rarr;</Link>
                        </div>
                        <div className={styles.grid}>
                            {FEATURED_PROPERTIES.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    </div>
                </section>

                <section className={`${styles.section} ${styles.bgSurface}`}>
                    <div className={styles.container}>
                        <h2 className={`${styles.sectionTitle} ${styles.textCenter}`}>Our Premium Services</h2>
                        <div className={styles.servicesGrid}>
                            <div className={styles.serviceCard}>
                                <h3>Buying & Selling</h3>
                                <p>Expert guidance for seamless property transactions.</p>
                                <Link href="/services/buying">Learn More</Link>
                            </div>
                            <div className={styles.serviceCard}>
                                <h3>Leasing</h3>
                                <p>Comprehensive leasing solutions for owners and tenants.</p>
                                <Link href="/services/leasing">Learn More</Link>
                            </div>
                            <div className={styles.serviceCard}>
                                <h3>Investment</h3>
                                <p>Strategic advice to maximize your real estate portfolio.</p>
                                <Link href="/services/investment">Learn More</Link>
                            </div>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <h2 className={`${styles.sectionTitle} ${styles.textCenter}`}>Client Testimonials</h2>
                        <div className={styles.testimonial}>
                            <blockquote>
                                "T&T Realty provided exceptional service in finding our dream home. Their attention to detail and market knowledge is unmatched."
                            </blockquote>
                            <cite>- Rajesh Kumar, South Delhi</cite>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
