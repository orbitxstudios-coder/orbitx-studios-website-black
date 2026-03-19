"use client";

import { useEffect, useState } from "react";
import Waves from "./Waves";

export default function Hero() {
    const [animationStage, setAnimationStage] = useState(0);

    useEffect(() => {
        const t1 = setTimeout(() => setAnimationStage(1), 2600);
        const t2 = setTimeout(() => setAnimationStage(2), 3200);
        const t3 = setTimeout(() => setAnimationStage(3), 3800);

        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
            clearTimeout(t3);
        };
    }, []);

    return (
        <section className="hero-section" id="home">
            <div className="hero-sticky">
                {/* Interactive wave background */}
                <Waves
                    lineColor="rgba(255, 255, 255, 0.12)"
                    glowColor="rgba(255, 255, 255, 0.8)"
                    backgroundColor="transparent"
                    waveSpeedX={0.012}
                    waveSpeedY={0.005}
                    waveAmpX={40}
                    waveAmpY={20}
                    xGap={12}
                    yGap={36}
                    friction={0.925}
                    tension={0.005}
                    maxCursorMove={120}
                    glowRadius={80}
                />

                {/* Logo - starts centered, scales up and fades */}
                <div
                    className={`hero-logo-container ${animationStage >= 1 ? "hero-logo-exit" : ""}`}
                >
                    <img src="/logo.png" alt="OrbitX Studios Logo" />
                </div>

                {/* Big Title — MindJoin style with varying letter sizes */}
                <h1
                    className={`hero-title ${animationStage >= 2 ? "hero-title-visible" : ""}`}
                >
                    <span className="hero-letter hero-letter-big">O</span>
                    <span className="hero-letter hero-letter-small">R</span>
                    <span className="hero-letter hero-letter-small">B</span>
                    <span className="hero-letter hero-letter-small">I</span>
                    <span className="hero-letter hero-letter-small">T</span>
                    <span className="hero-letter hero-letter-big">X</span>
                </h1>

                {/* Bottom content */}
                <div
                    className={`hero-content ${animationStage >= 3 ? "hero-content-visible" : ""}`}
                >
                    <div className="hero-subtitle">
                        <p>
                            We build digital experiences that launch brands into orbit. Web
                            development, social media, and AI automation — all under one roof.
                        </p>
                        <a href="#contact" className="hero-cta magnetic-btn">
                            <span>START A PROJECT</span>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path
                                    d="M3 8H13M13 8L9 4M13 8L9 12"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </a>
                    </div>

                    <div className="hero-stats">
                        {/* Removed 50+ Projects Delivered stat */}
                        <div className="hero-stat">
                            <div className="hero-stat-number">100%</div>
                            <div className="hero-stat-label">Client Satisfaction</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
