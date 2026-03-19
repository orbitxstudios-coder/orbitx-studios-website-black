"use client";

import { useEffect, useRef } from "react";

export default function Footer() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <footer className="footer-section reveal-section" ref={sectionRef}>
            {/* Top bar with values */}
            <div className="footer-values-bar">
                <span className="footer-value">BUILD</span>
                <div className="footer-value-line" />
                <span className="footer-value">LAUNCH</span>
                <div className="footer-value-line" />
                <span className="footer-value">GROW</span>
            </div>

            {/* Massive brand title */}
            <div className="footer-title-container">
                <h2 className="footer-title">
                    <span className="footer-letter footer-letter-big">O</span>
                    <span className="footer-letter footer-letter-small">R</span>
                    <span className="footer-letter footer-letter-small">B</span>
                    <span className="footer-letter footer-letter-small">I</span>
                    <span className="footer-letter footer-letter-small">T</span>
                    <span className="footer-letter footer-letter-big">X</span>
                </h2>
            </div>

            {/* Tagline + CTA row */}
            <div className="footer-cta-row">
                <div className="footer-tagline-block">
                    <div className="footer-tagline-line1">WHERE</div>
                    <div className="footer-tagline-line2">
                        <span className="footer-tagline-indent">VISION</span>
                    </div>
                    <div className="footer-tagline-line1">MEETS</div>
                    <div className="footer-tagline-line2">
                        <span className="footer-tagline-indent">EXECUTION.</span>
                    </div>
                </div>

                <div className="footer-cta-block">
                    <div className="footer-cta-arrows">
                        <svg width="24" height="60" viewBox="0 0 24 60" fill="none">
                            <path d="M12 0L12 55M12 55L2 45M12 55L22 45" stroke="rgba(245,240,232,0.3)" strokeWidth="1" />
                        </svg>
                    </div>
                    <div className="footer-cta-center">
                        <div className="footer-cta-hline" />
                        <a href="#contact" className="footer-contact-btn magnetic-btn">
                            <span>CONTACT US</span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <div className="footer-cta-hline" />
                    </div>
                    <div className="footer-cta-arrows">
                        <svg width="24" height="60" viewBox="0 0 24 60" fill="none">
                            <path d="M12 60L12 5M12 5L2 15M12 5L22 15" stroke="rgba(245,240,232,0.3)" strokeWidth="1" />
                        </svg>
                    </div>
                </div>

                <div className="footer-info-block">
                    <div className="footer-info-item">
                        <span className="footer-info-label">Email</span>
                        <a href="mailto:orbitxstudios@gmail.com" className="footer-info-value hover-link">
                            orbitxstudios@gmail.com
                        </a>
                    </div>
                    <div className="footer-info-item">
                        <span className="footer-info-label">Phone</span>
                        <a href="tel:+919689535546" className="footer-info-value hover-link">
                            +91 96895 35546
                        </a>
                    </div>
                </div>
            </div>

            {/* Footer bottom */}
            <div className="footer-bottom">
                <span className="footer-copy">© 2026 ORBITX STUDIOS</span>
                <div className="footer-socials">
                    <a href="https://www.instagram.com/orbitx_studios" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                        Instagram
                    </a>
                    <a href="https://www.linkedin.com/company/111699935" target="_blank" rel="noopener noreferrer" className="footer-social-link">
                        LinkedIn
                    </a>
                </div>
            </div>
        </footer>
    );
}
