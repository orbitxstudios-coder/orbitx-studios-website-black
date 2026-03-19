"use client";

import { useEffect, useRef } from "react";

const projects = [
    {
        name: "Palmonas",
        category: "Restaurant Website",
        image: "/palmonas.png",
        color: "#1a1a2e",
    },
    {
        name: "EcoClean",
        category: "Brand Identity",
        image: "/eco clean .png",
        color: "#0d1b0e",
    },
    {
        name: "ManageIt Social",
        category: "Social Media Tool",
        image: "/manageit.png",
        color: "#1b1b2f",
    },
    {
        name: "MD Fitness",
        category: "Fitness Brand",
        image: "/md fitness.png",
        color: "#1a0a0a",
    },
    {
        name: "PYNAA",
        category: "Luxury Jewelry",
        image: "/pynaa.png",
        color: "#1a1a1a",
    },
    {
        name: "Yellow Tulips",
        category: "Event Branding",
        image: "/yellow tulips.png",
        color: "#1a180e",
    },
];

export default function Portfolio() {
    const itemsRef = useRef([]);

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

        itemsRef.current.forEach((item) => {
            if (item) observer.observe(item);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <section className="portfolio" id="work">
            <div className="portfolio-header">
                <span className="portfolio-label">Our Clients</span>
                <div className="portfolio-line" />
                <span className="portfolio-label">Brands We've Built</span>
            </div>

            <div className="portfolio-grid">
                {projects.map((project, i) => (
                    <div
                        className="portfolio-item"
                        key={i}
                        ref={(el) => (itemsRef.current[i] = el)}
                        style={{
                            transitionDelay: `${i * 100}ms`,
                            background: project.color,
                        }}
                    >
                        <img src={project.image} alt={project.name} />
                        <div className="portfolio-overlay">
                            <span className="portfolio-name">{project.name}</span>
                            <span className="portfolio-category">{project.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
