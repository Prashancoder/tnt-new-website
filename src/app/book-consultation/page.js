'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import styles from './page.module.css';

export default function BookConsultation() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>Book a Consultation</h1>
                        <p className={styles.subtitle}>Schedule a meeting with our real estate experts.</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.formWrapper}>
                            <form className={styles.form}>
                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="serviceType">Service Type</label>
                                        <select id="serviceType">
                                            <option value="buying">Property Buying</option>
                                            <option value="selling">Property Selling</option>
                                            <option value="leasing">Leasing / Rental</option>
                                            <option value="investment">Investment Consultancy</option>
                                            <option value="general">General Inquiry</option>
                                        </select>
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="date">Preferred Date</label>
                                        <input type="date" id="date" />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="time">Preferred Time</label>
                                        <input type="time" id="time" />
                                    </div>
                                </div>

                                <div className={styles.grid}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="name">Full Name</label>
                                        <input type="text" id="name" placeholder="John Doe" />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">Email Address</label>
                                        <input type="email" id="email" placeholder="john@example.com" />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="phone">Phone Number</label>
                                        <input type="tel" id="phone" placeholder="+91 98765 43210" />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="message">Additional Details</label>
                                    <textarea id="message" rows="4" placeholder="Tell us more about your requirements..."></textarea>
                                </div>

                                <button type="submit" className={styles.submitBtn}>Confirm Booking</button>
                            </form>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
