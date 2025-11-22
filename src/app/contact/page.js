import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import styles from './page.module.css';

export default function Contact() {
    return (
        <>
            <Header />
            <main className={styles.main}>
                <section className={styles.hero}>
                    <div className={styles.container}>
                        <h1 className={styles.title}>Contact Us</h1>
                        <p className={styles.subtitle}>Get in touch with our expert team.</p>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.grid}>
                            <div className={styles.info}>
                                <h2>Get In Touch</h2>
                                <p className={styles.intro}>
                                    Whether you're looking to buy, sell, or lease, we're here to help.
                                    Visit our office or send us a message.
                                </p>

                                <div className={styles.contactDetails}>
                                    <div className={styles.detail}>
                                        <MapPin className={styles.icon} />
                                        <div>
                                            <h3>Head Office</h3>
                                            <p>123 Premium Tower, Golf Course Road,<br />Gurgaon, Haryana 122002</p>
                                        </div>
                                    </div>
                                    <div className={styles.detail}>
                                        <Phone className={styles.icon} />
                                        <div>
                                            <h3>Phone</h3>
                                            <p>+91 98765 43210</p>
                                        </div>
                                    </div>
                                    <div className={styles.detail}>
                                        <Mail className={styles.icon} />
                                        <div>
                                            <h3>Email</h3>
                                            <p>info@tntrealty.com</p>
                                        </div>
                                    </div>
                                    <div className={styles.detail}>
                                        <Clock className={styles.icon} />
                                        <div>
                                            <h3>Hours</h3>
                                            <p>Mon - Sat: 10:00 AM - 7:00 PM</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.formWrapper}>
                                <h2>Send a Message</h2>
                                <form className={styles.form}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="name">Name</label>
                                        <input type="text" id="name" placeholder="Your Name" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">Email</label>
                                        <input type="email" id="email" placeholder="Your Email" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="phone">Phone</label>
                                        <input type="tel" id="phone" placeholder="Your Phone Number" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="message">Message</label>
                                        <textarea id="message" rows="4" placeholder="How can we help you?"></textarea>
                                    </div>
                                    <button type="submit" className={styles.submitBtn}>Send Message</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
