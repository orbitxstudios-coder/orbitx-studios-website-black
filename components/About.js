"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export default function About() {
    const sectionRef = useRef(null);
    const heroTextRef = useRef(null);
    const dragCardRef = useRef(null);
    const dragTrackRef = useRef(null);
    const dragThumbRef = useRef(null);
    const dragHintRef = useRef(null);
    const dragRevealRef = useRef(null);
    const servicesTrackRef = useRef(null);
    const servicesContainerRef = useRef(null);

    const [linesRevealed, setLinesRevealed] = useState(false);
    const [openAccordion, setOpenAccordion] = useState(0);
    const [dragRevealed, setDragRevealed] = useState(false);

    // ── HEADLINE LINE REVEAL ──
    useEffect(() => {
        const el = heroTextRef.current;
        if (!el) return;

        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setLinesRevealed(true);
                        obs.disconnect();
                    }
                });
            },
            { threshold: 0.3 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);

    // ── DRAG-TO-REVEAL ──
    useEffect(() => {
        const track = dragTrackRef.current;
        const thumb = dragThumbRef.current;
        const hint = dragHintRef.current;
        const reveal = dragRevealRef.current;
        if (!track || !thumb) return;

        let isDragging = false;
        let startX = 0;
        let currentX = 0;
        const THRESHOLD = 0.78;

        function getTrackWidth() {
            return track.getBoundingClientRect().width - thumb.offsetWidth;
        }

        function clamp(v, min, max) {
            return Math.min(Math.max(v, min), max);
        }

        function setProgress(ratio) {
            const maxW = getTrackWidth();
            currentX = clamp(ratio * maxW, 0, maxW);
            thumb.style.transform = `translateX(${currentX}px)`;
            track.style.setProperty("--fill", (currentX / maxW) * 100 + "%");
            if (hint) hint.style.opacity = clamp(1 - ratio * 2, 0, 1);

            if (ratio >= THRESHOLD && !reveal.classList.contains("open")) {
                reveal.classList.add("open");
                setDragRevealed(true);
                snapThumb(1);
            }
        }

        function snapThumb(ratio) {
            thumb.style.transition =
                "transform 0.4s cubic-bezier(0.22,1,0.36,1)";
            setProgress(ratio);
            setTimeout(() => {
                thumb.style.transition = "";
            }, 400);
        }

        function onDown(e) {
            if (reveal.classList.contains("open")) return;
            isDragging = true;
            startX = e.clientX - currentX;
            track.setPointerCapture(e.pointerId);
            e.preventDefault();
        }

        function onMove(e) {
            if (!isDragging) return;
            const maxW = getTrackWidth();
            const x = clamp(e.clientX - startX, 0, maxW);
            setProgress(x / maxW);
        }

        function onUp() {
            if (!isDragging) return;
            isDragging = false;
            const maxW = getTrackWidth();
            const ratio = currentX / maxW;
            if (ratio < THRESHOLD) {
                snapThumb(0);
            }
        }

        track.addEventListener("pointerdown", onDown);
        track.addEventListener("pointermove", onMove);
        track.addEventListener("pointerup", onUp);

        return () => {
            track.removeEventListener("pointerdown", onDown);
            track.removeEventListener("pointermove", onMove);
            track.removeEventListener("pointerup", onUp);
        };
    }, []);

    // ── SERVICES HORIZONTAL DRAG SCROLL ──
    useEffect(() => {
        const track = servicesTrackRef.current;
        const container = servicesContainerRef.current;
        if (!track || !container) return;

        let isDown = false;
        let startX = 0;
        let scrollL = 0;
        let velX = 0;
        let lastX = 0;
        let raf;

        container.style.overflowX = "auto";
        container.style.scrollbarWidth = "none";
        container.style.msOverflowStyle = "none";

        function onMouseDown(e) {
            isDown = true;
            startX = e.pageX - track.offsetLeft;
            scrollL = container.scrollLeft;
            lastX = e.pageX;
            track.classList.add("dragging");
            cancelAnimationFrame(raf);
        }

        function onMouseUp() {
            if (!isDown) return;
            isDown = false;
            track.classList.remove("dragging");
            momentum();
        }

        function onMouseMove(e) {
            if (!isDown) return;
            e.preventDefault();
            velX = e.pageX - lastX;
            lastX = e.pageX;
            const x = e.pageX - track.offsetLeft;
            const walk = (x - startX) * 1.1;
            container.scrollLeft = scrollL - walk;
        }

        function momentum() {
            if (Math.abs(velX) < 0.5) return;
            container.scrollLeft -= velX;
            velX *= 0.92;
            raf = requestAnimationFrame(momentum);
        }

        track.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        window.addEventListener("mousemove", onMouseMove);

        // Touch
        let touchStartX = 0;
        function onTouchStart(e) {
            touchStartX = e.touches[0].clientX;
            scrollL = container.scrollLeft;
            cancelAnimationFrame(raf);
        }
        function onTouchMove(e) {
            const dx = touchStartX - e.touches[0].clientX;
            container.scrollLeft = scrollL + dx;
        }
        track.addEventListener("touchstart", onTouchStart, { passive: true });
        track.addEventListener("touchmove", onTouchMove, { passive: true });

        return () => {
            track.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            window.removeEventListener("mousemove", onMouseMove);
            track.removeEventListener("touchstart", onTouchStart);
            track.removeEventListener("touchmove", onTouchMove);
            cancelAnimationFrame(raf);
        };
    }, []);

    // ── SCROLL REVEAL for sub-sections ──
    useEffect(() => {
        const targets = sectionRef.current?.querySelectorAll(
            ".ab-accordion, .ab-services-scroll, .ab-drag-card"
        );
        if (!targets?.length) return;

        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.style.opacity = "1";
                        e.target.style.transform = "translateY(0)";
                        obs.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        targets.forEach((el) => {
            el.style.opacity = "0";
            el.style.transform = "translateY(32px)";
            el.style.transition =
                "opacity 0.8s cubic-bezier(0.22,1,0.36,1), transform 0.8s cubic-bezier(0.22,1,0.36,1)";
            obs.observe(el);
        });

        return () => obs.disconnect();
    }, []);

    // ── PARALLAX on headline ──
    useEffect(() => {
        if (!heroTextRef.current) return;

        function onMouseMove(e) {
            const lines = heroTextRef.current?.querySelectorAll(".ab-line");
            if (!lines) return;
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            const dx = (e.clientX - cx) / cx;
            const dy = (e.clientY - cy) / cy;

            lines.forEach((line, i) => {
                const depth = (i + 1) * 3.5;
                if (line.classList.contains("in-view")) {
                    line.style.transform = `translateY(0) translate(${dx * depth}px, ${dy * depth * 0.4}px)`;
                }
            });
        }

        document.addEventListener("mousemove", onMouseMove);
        return () => document.removeEventListener("mousemove", onMouseMove);
    }, [linesRevealed]);

    const handleAccordionClick = (index) => {
        setOpenAccordion(openAccordion === index ? -1 : index);
    };

    const accordionData = [
        {
            num: ".01",
            title: "Design is not decoration",
            body: "Every visual choice we make is strategic. Colour, type, spacing, motion — each element is engineered to guide attention and create trust before a single word is read.",
        },
        {
            num: ".02",
            title: "Speed is a feature",
            body: "We refuse to ship bloated websites. Everything is optimised — from asset loading to animation performance — because a slow site kills conversions before the user even sees your offer.",
        },
        {
            num: ".03",
            title: "AI isn't the future — it's now",
            body: "Businesses that don't automate in 2025 will be outpaced by those that do. We identify where AI can save you time, cut costs, and open entirely new growth channels — then we build it.",
        },
    ];

    return (
        <section id="about" className="ab-section" ref={sectionRef}>
            {/* Section top rule */}
            <div className="ab-rule">
                <span>WHO WE ARE</span>
                <span>ABOUT</span>
            </div>

            {/* HERO HEADLINE + drag-reveal */}
            <div className="ab-hero">
                <div className="ab-hero__text" ref={heroTextRef}>
                    <div className="ab-line-wrap">
                        <span className={`ab-line ${linesRevealed ? "in-view" : ""}`}>
                            WE BUILD
                        </span>
                    </div>
                    <div className="ab-line-wrap">
                        <span
                            className={`ab-line outline ${linesRevealed ? "in-view" : ""}`}
                            style={{ transitionDelay: "120ms" }}
                        >
                            DIGITAL
                        </span>
                    </div>
                    <div className="ab-line-wrap">
                        <span
                            className={`ab-line ${linesRevealed ? "in-view" : ""}`}
                            style={{ transitionDelay: "240ms" }}
                        >
                            ORBITS.
                        </span>
                    </div>
                </div>

                {/* Drag-to-reveal card */}
                <div className="ab-drag-card" ref={dragCardRef}>
                    <div className="ab-drag-card__track" ref={dragTrackRef}>
                        <div className="ab-drag-card__thumb" ref={dragThumbRef}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path
                                    d="M4 10h12M10 4l6 6-6 6"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                        <span className="ab-drag-card__hint" ref={dragHintRef}>
                            DRAG TO REVEAL
                        </span>
                    </div>
                    <div
                        className={`ab-drag-card__reveal ${dragRevealed ? "open" : ""}`}
                        ref={dragRevealRef}
                    >
                        <p className="ab-drag-card__copy">
                            OrbitX Studios exists for one reason — to make brands impossible
                            to ignore online. We blend sharp design, modern engineering, and
                            intelligent automation into experiences that don't just look good.
                            They <em>work.</em>
                        </p>
                        <a href="#contact" className="ab-btn">
                            Start a Project →
                        </a>
                    </div>
                </div>
            </div>

            {/* PHILOSOPHY — accordion */}
            <div className="ab-rule ab-rule--mid">
                <span>WHAT DRIVES US</span>
                <span>PHILOSOPHY</span>
            </div>

            <div className="ab-accordion">
                {accordionData.map((item, i) => (
                    <div
                        className={`ab-accordion__item ${openAccordion === i ? "open" : ""}`}
                        key={i}
                    >
                        <button
                            className="ab-accordion__trigger"
                            onClick={() => handleAccordionClick(i)}
                        >
                            <span className="ab-accordion__num">{item.num}</span>
                            <span className="ab-accordion__title">{item.title}</span>
                            <span className="ab-accordion__icon">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <line
                                        x1="9" y1="3" x2="9" y2="15"
                                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                                        className="icon-v"
                                    />
                                    <line
                                        x1="3" y1="9" x2="15" y2="9"
                                        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                                    />
                                </svg>
                            </span>
                        </button>
                        <div
                            className="ab-accordion__body"
                            style={{
                                maxHeight: openAccordion === i ? "200px" : "0",
                            }}
                        >
                            <p>{item.body}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* SERVICES — horizontal scroll */}
            <div className="ab-rule ab-rule--mid">
                <span>WHAT WE DO</span>
                <span>SERVICES</span>
            </div>

            <div className="ab-services-scroll" ref={servicesContainerRef}>
                <div className="ab-services-track" ref={servicesTrackRef}>
                    <div className="ab-service-card">
                        <div className="ab-service-card__num">.01</div>
                        <div className="ab-service-card__title">
                            WEB
                            <br />
                            DEVELOPMENT
                        </div>
                        <p className="ab-service-card__desc">
                            Custom websites and web apps built with modern stacks. From
                            landing pages to full-scale platforms — designed to convert.
                        </p>
                    </div>

                    <div className="ab-service-card">
                        <div className="ab-service-card__num">.02</div>
                        <div className="ab-service-card__title">
                            SOCIAL MEDIA
                            <br />
                            MARKETING
                        </div>
                        <p className="ab-service-card__desc">
                            Strategic content, brand voice, and growth campaigns that build
                            your audience and drive real, measurable engagement.
                        </p>
                    </div>

                    <div className="ab-service-card">
                        <div className="ab-service-card__num">.03</div>
                        <div className="ab-service-card__title">
                            AI
                            <br />
                            AUTOMATION
                        </div>
                        <p className="ab-service-card__desc">
                            Intelligent workflows powered by cutting-edge AI. Streamline
                            operations, reduce overhead, and unlock new potential.
                        </p>
                    </div>

                    <div className="ab-service-card ab-service-card--cta">
                        <div className="ab-service-card__title">
                            READY TO
                            <br />
                            LAUNCH?
                        </div>
                        <a href="#contact" className="ab-btn ab-btn--dark">
                            Let's Talk →
                        </a>
                    </div>
                </div>

                <div className="ab-scroll-hint">
                    <span>← DRAG TO EXPLORE →</span>
                </div>
            </div>

            {/* BOTTOM MARQUEE */}
            <div className="ab-marquee" aria-hidden="true">
                <div className="ab-marquee__track">
                    <span>
                        BUILD &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp; BUILD
                        &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp; BUILD
                        &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp;{" "}
                    </span>
                    <span>
                        BUILD &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp; BUILD
                        &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp; BUILD
                        &nbsp;·&nbsp; LAUNCH &nbsp;·&nbsp; GROW &nbsp;·&nbsp;{" "}
                    </span>
                </div>
            </div>
        </section>
    );
}
