"use client";

import { useRef, useState } from "react";
import styles from "../styles/ContactSection.module.css";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailSpotlight = useRef<HTMLDivElement>(null);
  const phoneSpotlight = useRef<HTMLDivElement>(null);
  const locationSpotlight = useRef<HTMLDivElement>(null);
  const formSpotlight = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement | HTMLDivElement | HTMLFormElement>, spotlightRef: React.RefObject<HTMLDivElement | null>) => {
    const card = e.currentTarget;
    const spotlight = spotlightRef.current;
    if (!card || !spotlight) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    spotlight.style.background = `radial-gradient(circle 220px at ${x}px ${y}px, rgba(249, 115, 22, 0.08), transparent 80%)`;
    spotlight.style.opacity = "1";
  };

  const handleMouseLeave = (spotlightRef: React.RefObject<HTMLDivElement | null>) => {
    if (spotlightRef.current) {
      spotlightRef.current.style.background = "";
      spotlightRef.current.style.opacity = "0";
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:mohamednaveed7401@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section className={styles.contactSection} id="contact-section">
      <div className={styles.ambient} />
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionTag}>Get In Touch</span>
          <h2 className={styles.sectionTitle}>Let&apos;s Work Together</h2>
          <p className={styles.sectionDesc}>
            Feel free to reach out for collaborations or just a friendly hello.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* Left Column: Info Cards & Socials */}
          <div className={styles.contactInfo}>
            <a 
              href="mailto:mohamednaveed7401@gmail.com" 
              className={styles.contactCard}
              onMouseMove={(e) => handleMouseMove(e, emailSpotlight)}
              onMouseLeave={() => handleMouseLeave(emailSpotlight)}
            >
              <div ref={emailSpotlight} className={styles.spotlight} />
              <div className={styles.contactIcon}>✉️</div>
              <div className={styles.contactDetails}>
                <h4>Email</h4>
                <p>mohamednaveed7401@gmail.com</p>
              </div>
            </a>

            <a 
              href="tel:+918248072767" 
              className={styles.contactCard}
              onMouseMove={(e) => handleMouseMove(e, phoneSpotlight)}
              onMouseLeave={() => handleMouseLeave(phoneSpotlight)}
            >
              <div ref={phoneSpotlight} className={styles.spotlight} />
              <div className={styles.contactIcon}>📱</div>
              <div className={styles.contactDetails}>
                <h4>Phone</h4>
                <p>+91 8248072767</p>
              </div>
            </a>

            <div 
              className={styles.contactCard}
              onMouseMove={(e) => handleMouseMove(e, locationSpotlight)}
              onMouseLeave={() => handleMouseLeave(locationSpotlight)}
            >
              <div ref={locationSpotlight} className={styles.spotlight} />
              <div className={styles.contactIcon}>📍</div>
              <div className={styles.contactDetails}>
                <h4>Location</h4>
                <p>Chennai, India</p>
              </div>
            </div>

            <div className={styles.socialLinks}>
              <a 
                href="https://www.linkedin.com/in/mohamad-naveed-47575a299/" 
                target="_blank" 
                rel="noopener noreferrer"
                title="LinkedIn"
              >
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a 
                href="https://github.com/mohamed-naveed" 
                target="_blank" 
                rel="noopener noreferrer"
                title="GitHub"
              >
                <svg fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form 
            className={styles.contactForm}
            onMouseMove={(e) => handleMouseMove(e, formSpotlight)}
            onMouseLeave={() => handleMouseLeave(formSpotlight)}
            onSubmit={handleFormSubmit}
          >
            <div ref={formSpotlight} className={styles.spotlight} />
            
            <div className={styles.formGroup}>
              <label htmlFor="name">Your Name</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">Your Email</label>
              <input 
                type="email" 
                id="email" 
                placeholder="john@example.com" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">Message</label>
              <textarea 
                id="message" 
                placeholder="Tell me about your project..." 
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
