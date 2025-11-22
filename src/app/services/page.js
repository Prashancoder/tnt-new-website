import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import styles from './page.module.css';

const SERVICES = [
    {
        title: 'Property Buying',
        description: 'We help you find the perfect property that matches your lifestyle and budget.',
        link: '/services/buying'
    },
    {
        title: 'Property Selling',
        description: 'Get the best value for your property with our strategic marketing and negotiation.',
        link: '/services/selling'
    },
    {
        title: 'Leasing & Rentals',
        description: 'Comprehensive leasing solutions for residential and commercial properties.',
        link: '/services/leasing'
    },
    {
        title: 'Investment Consultancy',
        description: 'Expert advice to build and manage a profitable real estate portfolio.',
        link: '/services/investment'
    },
    {
        title: 'Legal Advisory',
        description: 'End-to-end legal support for property documentation and compliance.',
        link: '/services/legal'
    },
    {
        title: 'Property Management',
        description: 'Hassle-free management of your assets, from maintenance to tenant handling.',
        link: '/services/management'
    }
];

export default function Services() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>Our Services</h1>
                        <p className={styles.subtitle}>Comprehensive Real Estate Solutions Tailored for You.</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.grid}>
                            {SERVICES.map((service, index) => (
                                <div key={index} className={styles.card}>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                    <Link href={service.link} className={styles.link}>Learn More &rarr;</Link>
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
