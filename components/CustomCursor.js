"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const cursorDotRef = useRef(null);
    const cursorTextRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const dot = cursorDotRef.current;
        const textEl = cursorTextRef.current;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const handleMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Dot follows exactly
            gsap.set(dot, {
                x: mouseX,
                y: mouseY,
            });
        };

        const animate = () => {
            // Smooth follow for outer ring
            cursorX += (mouseX - cursorX) * 0.12;
            cursorY += (mouseY - cursorY) * 0.12;

            gsap.set(cursor, {
                x: cursorX,
                y: cursorY,
            });

            requestAnimationFrame(animate);
        };

        animate();

        // Hover effects on interactive elements
        const handleEnterLink = () => {
            gsap.to(cursor, {
                width: 80,
                height: 80,
                borderColor: "rgba(245, 240, 232, 0.5)",
                duration: 0.3,
                ease: "power2.out",
            });
        };

        const handleLeaveLink = () => {
            gsap.to(cursor, {
                width: 40,
                height: 40,
                borderColor: "rgba(245, 240, 232, 0.3)",
                duration: 0.3,
                ease: "power2.out",
            });
            gsap.to(textEl, { opacity: 0, duration: 0.2 });
        };

        const handleEnterProject = () => {
            gsap.to(cursor, {
                width: 100,
                height: 100,
                background: "rgba(245, 240, 232, 0.1)",
                borderColor: "rgba(245, 240, 232, 0.5)",
                duration: 0.4,
                ease: "power2.out",
            });
            textEl.textContent = "VIEW";
            gsap.to(textEl, { opacity: 1, duration: 0.3, delay: 0.1 });
        };

        const handleLeaveProject = () => {
            gsap.to(cursor, {
                width: 40,
                height: 40,
                background: "transparent",
                borderColor: "rgba(245, 240, 232, 0.3)",
                duration: 0.3,
                ease: "power2.out",
            });
            gsap.to(textEl, { opacity: 0, duration: 0.2 });
        };

        window.addEventListener("mousemove", handleMouseMove);

        // Bind hover events
        const links = document.querySelectorAll(
            "a, button, .hero-cta, .contact-btn, .footer-social-link"
        );
        const projects = document.querySelectorAll(".portfolio-item");

        links.forEach((link) => {
            link.addEventListener("mouseenter", handleEnterLink);
            link.addEventListener("mouseleave", handleLeaveLink);
        });

        projects.forEach((proj) => {
            proj.addEventListener("mouseenter", handleEnterProject);
            proj.addEventListener("mouseleave", handleLeaveProject);
        });

        // Magnetic button effect
        const magneticBtns = document.querySelectorAll(".magnetic-btn");
        magneticBtns.forEach((btn) => {
            btn.addEventListener("mousemove", (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(btn, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.3,
                    ease: "power2.out",
                });
            });

            btn.addEventListener("mouseleave", () => {
                gsap.to(btn, {
                    x: 0,
                    y: 0,
                    duration: 0.5,
                    ease: "elastic.out(1, 0.3)",
                });
            });
        });

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            links.forEach((link) => {
                link.removeEventListener("mouseenter", handleEnterLink);
                link.removeEventListener("mouseleave", handleLeaveLink);
            });
            projects.forEach((proj) => {
                proj.removeEventListener("mouseenter", handleEnterProject);
                proj.removeEventListener("mouseleave", handleLeaveProject);
            });
        };
    }, []);

    return (
        <>
            <div className="custom-cursor" ref={cursorRef}>
                <span className="cursor-text" ref={cursorTextRef}></span>
            </div>
            <div className="cursor-dot" ref={cursorDotRef} />
        </>
    );
}
