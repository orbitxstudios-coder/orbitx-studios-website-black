"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
    const [showLogo, setShowLogo] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowLogo(window.scrollY > window.innerHeight);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="navbar">
            <div className="navbar-values">
                <span className="navbar-value">BUILD</span>
                <div className="navbar-line" />
                <span className="navbar-value">LAUNCH</span>
                <div className="navbar-line" />
                <span className="navbar-value">GROW</span>
            </div>
            <img
                src="/logo.png"
                alt="OrbitX Studios"
                className={`navbar-logo ${showLogo ? "visible" : ""}`}
            />
        </nav>
    );
}
