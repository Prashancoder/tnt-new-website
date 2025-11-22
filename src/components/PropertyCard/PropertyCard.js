import Link from 'next/link';
import { MapPin, Bed, Bath, Square } from 'lucide-react';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageWrapper}>
                <img src={property.image} alt={property.title} className={styles.image} />
                <div className={styles.tag}>{property.type}</div>
            </div>
            <div className={styles.content}>
                <div className={styles.price}>{property.price}</div>
                <h3 className={styles.title}>
                    <Link href={`/properties/${property.slug}`}>{property.title}</Link>
                </h3>
                <div className={styles.location}>
                    <MapPin size={16} />
                    <span>{property.location}</span>
                </div>
                <div className={styles.specs}>
                    <div className={styles.spec}>
                        <Bed size={18} />
                        <span>{property.beds} Beds</span>
                    </div>
                    <div className={styles.spec}>
                        <Bath size={18} />
                        <span>{property.baths} Baths</span>
                    </div>
                    <div className={styles.spec}>
                        <Square size={18} />
                        <span>{property.area} sqft</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
