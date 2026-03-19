"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const SERVICES_DATA = [
    {
        num: ".01",
        title: "WEB<br>DEVELOPMENT",
        body: "Custom websites and web applications built with modern technologies. From landing pages to full-stack platforms — designed to convert and perform.",
        tags: ["Landing Pages", "Web Apps", "E-Commerce", "Full-Stack"],
        steps: [
            "Discovery call & brief",
            "Wireframes & design system",
            "Development & testing",
            "Launch & handoff",
        ],
        cta: "Start a Project →",
    },
    {
        num: ".02",
        title: "SOCIAL MEDIA<br>MARKETING",
        body: "Strategic social media management and marketing that builds your brand presence, engages your audience, and drives measurable growth.",
        tags: ["Content Strategy", "Brand Voice", "Growth Campaigns", "Analytics"],
        steps: [
            "Brand audit & strategy",
            "Content calendar setup",
            "Creation & scheduling",
            "Monthly reporting & growth",
        ],
        cta: "Grow My Brand →",
    },
    {
        num: ".03",
        title: "AI<br>AUTOMATION",
        body: "Intelligent automation solutions powered by cutting-edge AI. Streamline workflows, reduce costs, and unlock new possibilities for your business.",
        tags: [
            "Workflow Automation",
            "AI Chatbots",
            "Process Optimisation",
            "Integrations",
        ],
        steps: [
            "Process mapping & audit",
            "AI tool selection & design",
            "Build, test & integrate",
            "Deploy & monitor",
        ],
        cta: "Automate Now →",
    },
];

export default function Services() {
    const wrapRef = useRef(null);
    const ringRef = useRef(null);
    const itemsRef = useRef([]);

    const [activeItem, setActiveItem] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [activeModalData, setActiveModalData] = useState(null);
    const [cardFlipped, setCardFlipped] = useState(false);

    // Orbital carousel logic
    useEffect(() => {
        const wrap = wrapRef.current;
        const ring = ringRef.current;
        const items = itemsRef.current.filter(Boolean);
        if (!wrap || !ring || items.length === 0) return;

        const COUNT = items.length;

        let angle = 0;
        let dragging = false;
        let dragStartAngle = 0;
        let mouseAngle0 = 0;
        let prevMouseAngle = 0;
        let velocity = 0;
        let raf;
        let hasDragged = false;
        let idleTimer;
        let idleRunning = false;

        function placeItems() {
            const R = wrap.offsetWidth * 0.38;
            const cx = wrap.offsetWidth / 2;
            const cy = wrap.offsetHeight / 2;
            items.forEach((item, i) => {
                const theta = (i / COUNT) * 2 * Math.PI;
                item.style.left = cx + R * Math.cos(theta) + "px";
                item.style.top = cy + R * Math.sin(theta) + "px";
            });
        }

        placeItems();
        window.addEventListener("resize", placeItems);

        function applyAngle(deg) {
            ring.style.transform = `rotate(${deg}deg)`;
            items.forEach((item) => {
                item.style.setProperty("--counter-rot", `${-deg}deg`);
                const body = item.querySelector(".sv-orbit-item__body");
                if (body) body.style.transform = `rotate(${-deg}deg)`;
            });
        }

        function pointerAngleDeg(e) {
            const rect = wrap.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const px = (e.touches ? e.touches[0].clientX : e.clientX) - cx;
            const py = (e.touches ? e.touches[0].clientY : e.clientY) - cy;
            return Math.atan2(py, px) * (180 / Math.PI);
        }

        function onDown(e) {
            dragging = true;
            hasDragged = false;
            cancelAnimationFrame(raf);
            velocity = 0;
            mouseAngle0 = pointerAngleDeg(e);
            dragStartAngle = angle;
            prevMouseAngle = mouseAngle0;
            wrap.style.cursor = "grabbing";
        }

        function onMove(e) {
            if (!dragging) return;
            const ma = pointerAngleDeg(e);
            let delta = ma - mouseAngle0;
            if (delta > 180) delta -= 360;
            if (delta < -180) delta += 360;
            velocity = ma - prevMouseAngle;
            prevMouseAngle = ma;
            angle = dragStartAngle + delta;
            applyAngle(angle);
            if (Math.abs(delta) > 3) hasDragged = true;
        }

        function onUp() {
            if (!dragging) return;
            dragging = false;
            wrap.style.cursor = "grab";
            let vel = velocity;
            function momentum() {
                if (Math.abs(vel) < 0.08) return;
                vel *= 0.93;
                angle += vel;
                applyAngle(angle);
                raf = requestAnimationFrame(momentum);
            }
            raf = requestAnimationFrame(momentum);
        }

        wrap.addEventListener("mousedown", onDown);
        wrap.addEventListener("touchstart", onDown, { passive: true });
        window.addEventListener("mousemove", onMove);
        window.addEventListener("touchmove", onMove, { passive: true });
        window.addEventListener("mouseup", onUp);
        window.addEventListener("touchend", onUp);

        function startIdle() {
            if (idleRunning) return;
            idleRunning = true;
            function idleTick() {
                if (dragging) {
                    idleRunning = false;
                    return;
                }
                angle += 0.1;
                applyAngle(angle);
                raf = requestAnimationFrame(idleTick);
            }
            raf = requestAnimationFrame(idleTick);
        }

        function resetIdle() {
            clearTimeout(idleTimer);
            idleRunning = false;
            cancelAnimationFrame(raf);
            idleTimer = setTimeout(startIdle, 2500);
        }

        wrap.addEventListener("mouseenter", () => {
            cancelAnimationFrame(raf);
            idleRunning = false;
            clearTimeout(idleTimer);
        });
        wrap.addEventListener("mouseleave", resetIdle);
        wrap.addEventListener("mousedown", resetIdle);
        resetIdle();

        applyAngle(angle);

        // Attach click handler via a custom property or dataset to detect dragging
        wrap.dataset.isDragging = "false";
        const updateDragStatus = () => {
            wrap.dataset.isDragging = hasDragged ? "true" : "false";
        };
        window.addEventListener("mouseup", updateDragStatus);
        window.addEventListener("touchend", updateDragStatus);

        return () => {
            window.removeEventListener("resize", placeItems);
            wrap.removeEventListener("mousedown", onDown);
            wrap.removeEventListener("touchstart", onDown);
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("touchmove", onMove);
            window.removeEventListener("mouseup", onUp);
            window.removeEventListener("touchend", onUp);
            wrap.removeEventListener("mouseenter", () => { });
            wrap.removeEventListener("mouseleave", resetIdle);
            wrap.removeEventListener("mousedown", resetIdle);
            window.removeEventListener("mouseup", updateDragStatus);
            window.removeEventListener("touchend", updateDragStatus);
            cancelAnimationFrame(raf);
            clearTimeout(idleTimer);
        };
    }, []);

    // Handle keyboard/esc for modal
    useEffect(() => {
        function onKeyDown(e) {
            if (e.key === "Escape" && modalOpen) {
                closeModal();
            }
        }
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [modalOpen]);

    const handleItemClick = (index) => {
        const wrap = wrapRef.current;
        if (wrap?.dataset.isDragging === "true") return; // Prevent click if we were just dragging
        setActiveModalData(SERVICES_DATA[index]);
        setModalOpen(true);
        setCardFlipped(false);
        document.body.style.overflow = "hidden";
    };

    const closeModal = () => {
        setModalOpen(false);
        document.body.style.overflow = "";
        setTimeout(() => {
            setCardFlipped(false);
            setActiveModalData(null);
        }, 400); // Wait for transition
    };

    return (
        <section id="services" className="sv-section">
            {/* Rule */}
            <div className="sv-rule">
                <span>WHAT WE DO</span>
                <span>SERVICES</span>
            </div>

            {/* Headline */}
            <div className="sv-headline">
                <h2 className="sv-headline__h2">
                    <span className="sv-hl">THREE</span>
                    <span className="sv-hl sv-hl--outline">WEAPONS.</span>
                </h2>
                <p className="sv-headline__sub">Click any service node to explore</p>
            </div>

            {/* Orbital Carousel */}
            <div className="sv-orbit-section">
                <div className="sv-orbit-wrap" id="svOrbitWrap" ref={wrapRef}>
                    {/* Deco rings */}
                    <div className="sv-ring-deco sv-ring-deco--outer"></div>
                    <div className="sv-ring-deco sv-ring-deco--mid"></div>
                    <div className="sv-ring-deco sv-ring-deco--inner"></div>

                    {/* Centre readout */}
                    <div className="sv-orbit-center" id="svOrbitCenter">
                        <span className="sv-oc-num" id="svCentreNum">
                            {activeItem !== null ? SERVICES_DATA[activeItem].num : "—"}
                        </span>
                        <span className="sv-oc-name" id="svCentreName">
                            {activeItem !== null
                                ? SERVICES_DATA[activeItem].title.replace("<br>", " ")
                                : "ORBITX"}
                        </span>
                        <span className="sv-oc-sub" id="svCentreSub">
                            {activeItem !== null
                                ? SERVICES_DATA[activeItem].tags[0] // Simple substitute for desc
                                : "drag · click to open"}
                        </span>
                    </div>

                    {/* Rotating ring */}
                    <div className="sv-orbit-ring" id="svOrbitRing" ref={ringRef}>
                        {SERVICES_DATA.map((service, i) => (
                            <div
                                className={`sv-orbit-item ${activeItem === i ? "sv-item-active" : ""}`}
                                key={i}
                                data-i={i}
                                ref={(el) => (itemsRef.current[i] = el)}
                                onMouseEnter={() => setActiveItem(i)}
                                onMouseLeave={() => setActiveItem(null)}
                                onClick={() => handleItemClick(i)}
                            >
                                <div className="sv-orbit-item__body">
                                    {i === 0 && (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 22 22"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.3"
                                            strokeLinecap="round"
                                        >
                                            <rect x="2" y="4" width="18" height="14" rx="1" />
                                            <line x1="2" y1="8" x2="20" y2="8" />
                                            <line x1="6" y1="12" x2="16" y2="12" />
                                            <line x1="6" y1="15" x2="13" y2="15" />
                                        </svg>
                                    )}
                                    {i === 1 && (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 22 22"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.3"
                                            strokeLinecap="round"
                                        >
                                            <circle cx="16" cy="5" r="2" />
                                            <circle cx="6" cy="11" r="2" />
                                            <circle cx="16" cy="17" r="2" />
                                            <line x1="7.8" y1="10" x2="14.2" y2="6.5" />
                                            <line x1="7.8" y1="12" x2="14.2" y2="15.5" />
                                        </svg>
                                    )}
                                    {i === 2 && (
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 22 22"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.3"
                                            strokeLinecap="round"
                                        >
                                            <polygon points="11,2 20,7 20,15 11,20 2,15 2,7" />
                                            <circle cx="11" cy="11" r="2.5" />
                                            <line x1="11" y1="2" x2="11" y2="8.5" />
                                            <line x1="11" y1="13.5" x2="11" y2="20" />
                                        </svg>
                                    )}
                                    <span>{service.title.split("<br>")[0]}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="sv-orbit-hint">
                    ← DRAG TO SPIN &nbsp;·&nbsp; CLICK TO OPEN →
                </p>
            </div>

            {/* Bottom rule */}
            <div className="sv-rule sv-rule-bottom">
                <span>BUILD · LAUNCH · GROW</span>
                <a href="#contact" className="sv-rule__cta">
                    Start a Project →
                </a>
            </div>

            {/* MODAL OVERLAY */}
            <div
                className={`sv-overlay ${modalOpen ? "open" : ""}`}
                aria-hidden={!modalOpen}
                onClick={(e) => {
                    if (e.target.classList.contains("sv-overlay")) closeModal();
                }}
            >
                <button
                    className="sv-overlay__close"
                    aria-label="Close"
                    onClick={closeModal}
                >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <line
                            x1="2" y1="2" x2="16" y2="16"
                            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                        />
                        <line
                            x1="16" y1="2" x2="2" y2="16"
                            stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                        />
                    </svg>
                </button>

                {/* Flip card */}
                <div className={`sv-card ${cardFlipped ? "flipped" : ""}`}>
                    {activeModalData && (
                        <>
                            {/* FRONT */}
                            <div className="sv-card__face sv-card__front">
                                <div className="sv-card__num">{activeModalData.num}</div>
                                <div className="sv-card__eyebrow">Core Service</div>
                                <h3
                                    className="sv-card__title"
                                    dangerouslySetInnerHTML={{ __html: activeModalData.title }}
                                />
                                <p className="sv-card__body">{activeModalData.body}</p>
                                <ul className="sv-card__tags">
                                    {activeModalData.tags.map((tag, i) => (
                                        <li key={i}>{tag}</li>
                                    ))}
                                </ul>
                                <button
                                    className="sv-card__flipbtn"
                                    onClick={() => setCardFlipped(true)}
                                >
                                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M2 8a6 6 0 0 1 10.47-3.99M14 8a6 6 0 0 1-10.47 3.99"
                                            stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
                                        />
                                        <path
                                            d="M12 4.5V8h-3.5M4 11.5V8h3.5"
                                            stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
                                        />
                                    </svg>
                                    See our process
                                </button>
                            </div>

                            {/* BACK */}
                            <div className="sv-card__face sv-card__back">
                                <div className="sv-card__num">{activeModalData.num}</div>
                                <h4 className="sv-card__back-title">HOW IT WORKS</h4>
                                <ol className="sv-card__steps">
                                    {activeModalData.steps.map((step, i) => (
                                        <li key={i}>
                                            <span>0{i + 1}</span>
                                            {step}
                                        </li>
                                    ))}
                                </ol>
                                <button
                                    className="sv-card__flipbtn sv-card__flipbtn--inv"
                                    onClick={() => setCardFlipped(false)}
                                >
                                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                                        <path
                                            d="M14 8a6 6 0 0 1-10.47 3.99M2 8a6 6 0 0 1 10.47-3.99"
                                            stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"
                                        />
                                        <path
                                            d="M4 11.5V8h3.5M12 4.5V8h-3.5"
                                            stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
                                        />
                                    </svg>
                                    Back
                                </button>
                                <a
                                    href="#contact"
                                    className="sv-card__cta"
                                    onClick={closeModal}
                                >
                                    {activeModalData.cta}
                                </a>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    );
}
