"use client";

import { useEffect, useState } from "react";

export default function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => setIsVisible(window.scrollY > 500);

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    return (
        <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`fixed bottom-6 right-5 z-40 flex size-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-foreground shadow-[0_8px_28px_-10px_rgba(13,15,20,0.3)] backdrop-blur-xl transition-[opacity,transform,background-color,color] duration-300 hover:border-primary/30 hover:bg-white hover:text-primary sm:bottom-8 sm:right-8 sm:size-12 ${isVisible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
            >
                <path d="m6 14 6-6 6 6M12 8v11" />
            </svg>
        </button>
    );
}
