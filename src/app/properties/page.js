'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import PropertyCard from '@/components/PropertyCard/PropertyCard';
import { useState } from 'react';
import styles from './page.module.css';

// Mock Data (Extended)
const PROPERTIES = [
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
    {
        id: 4,
        title: 'Modern Penthouse',
        slug: 'modern-penthouse-mumbai',
        price: '₹ 15.0 Cr',
        location: 'Bandra West, Mumbai',
        type: 'Sale',
        beds: 4,
        baths: 5,
        area: 3500,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80',
    },
    {
        id: 5,
        title: 'Affordable Flat in Pune',
        slug: 'affordable-flat-pune',
        price: '₹ 32,000/mo',
        location: 'Hinjewadi, Pune',
        type: 'Rent',
        beds: 2,
        baths: 2,
        area: 950,
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1771&q=80',
    },
    {
        id: 6,
        title: 'Beachfront Villa in Goa',
        slug: 'beachfront-villa-goa',
        price: '₹ 9.5 Cr',
        location: 'Candolim Beach, Goa',
        type: 'Sale',
        beds: 4,
        baths: 4,
        area: 3000,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1770&q=80',
    },
    {
        id: 7,
        title: 'Studio Apartment in Bangalore',
        slug: 'studio-apartment-bangalore',
        price: '₹ 25,000/mo',
        location: 'Indiranagar, Bangalore',
        type: 'Rent',
        beds: 1,
        baths: 1,
        area: 600,
        image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?auto=format&fit=crop&w=1770&q=80',
    },

];

export default function Properties() {
    const [filter, setFilter] = useState('All');

    const filteredProperties = filter === 'All'
        ? PROPERTIES
        : PROPERTIES.filter(p => p.type === filter);

    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.header}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>Properties</h1>
                        <div className={styles.filters}>
                            <button
                                className={`${styles.filterBtn} ${filter === 'All' ? styles.active : ''}`}
                                onClick={() => setFilter('All')}
                            >
                                All
                            </button>
                            <button
                                className={`${styles.filterBtn} ${filter === 'Sale' ? styles.active : ''}`}
                                onClick={() => setFilter('Sale')}
                            >
                                For Sale
                            </button>
                            <button
                                className={`${styles.filterBtn} ${filter === 'Rent' ? styles.active : ''}`}
                                onClick={() => setFilter('Rent')}
                            >
                                For Rent
                            </button>
                        </div>
                    </div>
                </section>

                <section className={styles.listing}>
                    <div className={styles.container}>
                        <div className={styles.grid}>
                            {filteredProperties.map((property) => (
                                <PropertyCard key={property.id} property={property} />
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
