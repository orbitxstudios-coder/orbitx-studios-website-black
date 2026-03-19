"use client";

import { useEffect, useRef, useState } from "react";

export default function Contact() {
    const sectionRef = useRef(null);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        service: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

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
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(
            `Project Inquiry: ${formData.service || "General"}`
        );
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
        );
        window.open(
            `mailto:orbitxstudios@gmail.com?subject=${subject}&body=${body}`,
            "_blank"
        );
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <section className="contact-section reveal-section" id="contact" ref={sectionRef}>
            {/* Section header */}
            <div className="contact-header">
                <span className="contact-label">GET IN TOUCH</span>
                <div className="contact-header-line" />
                <span className="contact-label">LET'S TALK</span>
            </div>

            <div className="contact-grid">
                {/* Left — Tagline + Info */}
                <div className="contact-left">
                    <div className="contact-tagline">LET'S BUILD</div>
                    <div className="contact-tagline-sub">SOMETHING GREAT.</div>

                    <div className="contact-info">
                        <div className="contact-info-item">
                            <span className="contact-info-label">Email</span>
                            <a
                                href="mailto:orbitxstudios@gmail.com"
                                className="contact-info-value hover-link"
                            >
                                orbitxstudios@gmail.com
                            </a>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-label">Phone</span>
                            <a
                                href="tel:+919689535546"
                                className="contact-info-value hover-link"
                            >
                                +91 96895 35546
                            </a>
                        </div>
                        <div className="contact-info-item">
                            <span className="contact-info-label">Follow Us</span>
                            <div className="contact-socials-inline">
                                <a
                                    href="https://www.instagram.com/orbitx_studios"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover-link"
                                >
                                    Instagram ↗
                                </a>
                                <a
                                    href="https://www.linkedin.com/company/111699935"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover-link"
                                >
                                    LinkedIn ↗
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right — Contact Form */}
                <div className="contact-right">
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label" htmlFor="name">
                                Your Name
                            </label>
                            <input
                                className="form-input"
                                type="text"
                                id="name"
                                placeholder="John Doe"
                                required
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="email">
                                Email Address
                            </label>
                            <input
                                className="form-input"
                                type="email"
                                id="email"
                                placeholder="hello@example.com"
                                required
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="service">
                                Service Needed
                            </label>
                            <select
                                className="form-input form-select"
                                id="service"
                                value={formData.service}
                                onChange={(e) =>
                                    setFormData({ ...formData, service: e.target.value })
                                }
                            >
                                <option value="">Select a service...</option>
                                <option value="Web Development">Web Development</option>
                                <option value="Social Media Marketing">
                                    Social Media Marketing
                                </option>
                                <option value="AI Automation">AI Automation</option>
                                <option value="Full Package">Full Package</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label className="form-label" htmlFor="message">
                                Tell Us About Your Project
                            </label>
                            <textarea
                                className="form-input form-textarea"
                                id="message"
                                rows="4"
                                placeholder="Describe your project, goals, and timeline..."
                                required
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData({ ...formData, message: e.target.value })
                                }
                            />
                        </div>

                        <button
                            type="submit"
                            className={`contact-btn magnetic-btn ${submitted ? "submitted" : ""}`}
                        >
                            <span>{submitted ? "MESSAGE SENT ✓" : "SEND MESSAGE"}</span>
                            {!submitted && (
                                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                                    <path
                                        d="M3 8H13M13 8L9 4M13 8L9 12"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
