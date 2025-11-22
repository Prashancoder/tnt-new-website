'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { MapPin, Bed, Bath, Square, Phone, Mail } from 'lucide-react';
import { use } from 'react';
import styles from './page.module.css';

// Mock Data (Same as Properties page for consistency)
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
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1771&q=80',
        description: 'Ultra-premium villa with private pool and lush landscape in South Delhi’s most luxurious neighborhood.',
        amenities: ['Private Pool', 'Home Theater', 'Servant Room', '4 Car Parking', 'Power Backup', '24/7 Security'],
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
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1770&q=80',
        description: 'A luxury 3BHK apartment with premium facilities and stunning city views. Located in Gurgaon’s elite area.',
        amenities: ['Clubhouse', 'Gym', 'Swimming Pool', 'Gated Community', 'Reserved Parking'],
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
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1769&q=80',
        description: 'Fully furnished corporate office space ideal for startups and businesses. Located in prime IT hub.',
        amenities: ['Central AC', 'CCTV', 'Lift', 'Conference Room', 'Parking'],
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
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1770&q=80',
        description: 'Luxury Penthouse with skyline views of Mumbai and exclusive rooftop access.',
        amenities: ['Rooftop Lounge', 'Jacuzzi', 'Private Elevator', 'Sea View', 'Smart Home System'],
    },
    {
        id: 5,
        title: 'Luxury Apartment in Pune',
        slug: 'luxury-apartment-pune',
        price: '₹ 32,000/mo',
        location: 'Hinjewadi, Pune',
        type: 'Rent',
        beds: 2,
        baths: 2,
        area: 950,
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1771&q=80',
        description: 'Fully furnished luxury apartment in the IT hub of Pune with modern interiors.',
        amenities: ['Gym', 'Swimming Pool', 'Clubhouse', 'Security', 'Kids Play Area'],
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
        description: 'A peaceful and beautiful villa located right next to the beach. Perfect for luxury living.',
        amenities: ['Private Garden', 'Swimming Pool', 'Beach Access', 'Terrace View'],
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
        description: 'Modern fully furnished studio apartment ideal for bachelors and professionals.',
        amenities: ['WiFi', 'Security', 'Parking', 'Smart Lock'],
    },
];


export default function PropertyDetail({ params }) {
    // Unwrap params using React.use()
    const unwrappedParams = use(params);
    const { slug } = unwrappedParams;

    const property = PROPERTIES.find(p => p.slug === slug);

    if (!property) {
        return (
            <>
                <Header />
                <main className={styles.main}>
                    <div className={styles.container}>
                        <h1>Property Not Found</h1>
                        <Link href="/properties" className={styles.backLink}>&larr; Back to Properties</Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.heroImage}>
                    <img src={property.image} alt={property.title} />
                    <div className={styles.overlay}>
                        <div className={styles.container}>
                            <span className={styles.tag}>{property.type}</span>
                            <h1 className={styles.title}>{property.title}</h1>
                            <div className={styles.location}>
                                <MapPin size={20} />
                                <span>{property.location}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.details}>
                            <div className={styles.price}>{property.price}</div>

                            <div className={styles.specs}>
                                <div className={styles.spec}>
                                    <Bed size={24} />
                                    <span>{property.beds} Beds</span>
                                </div>
                                <div className={styles.spec}>
                                    <Bath size={24} />
                                    <span>{property.baths} Baths</span>
                                </div>
                                <div className={styles.spec}>
                                    <Square size={24} />
                                    <span>{property.area} sqft</span>
                                </div>
                            </div>

                            <div className={styles.section}>
                                <h2>Description</h2>
                                <p>{property.description}</p>
                            </div>

                            <div className={styles.section}>
                                <h2>Amenities</h2>
                                <ul className={styles.amenities}>
                                    {property.amenities.map((amenity, index) => (
                                        <li key={index}>{amenity}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className={styles.sidebar}>
                            <div className={styles.contactCard}>
                                <h3>Interested in this property?</h3>
                                <p>Contact our agent to schedule a viewing.</p>
                                <div className={styles.agent}>
                                    <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Agent" />
                                    <div>
                                        <h4>John Doe</h4>
                                        <p>Senior Consultant</p>
                                    </div>
                                </div>
                                <div className={styles.actions}>
                                    <button className={styles.primaryBtn}>
                                        <Phone size={18} /> Call Agent
                                    </button>
                                    <Link href="/book-consultation" className={styles.secondaryBtn}>
                                        <Mail size={18} /> Book Viewing
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
