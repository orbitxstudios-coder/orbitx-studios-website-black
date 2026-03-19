"use client";

import { useState, useEffect } from "react";

export default function LoadingScreen() {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setHidden(true);
        }, 2400);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={`loading-screen ${hidden ? "hidden" : ""}`}>
            <img src="/black logo.png" alt="OrbitX" className="loading-logo" style={{ filter: 'invert(1)' }} />
            <div className="loading-text">OrbitX Studios</div>
            <div className="loading-bar">
                <div className="loading-bar-inner" />
            </div>
        </div>
    );
}
