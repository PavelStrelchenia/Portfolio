"use client";

import Container from "@/components/layout/container";
import Link from "next/link";
import { useState } from "react";

const navigationItems = [
    { href: "#about", label: "About" },
    { href: "#tech-stack", label: "Tech Stack" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <Container className="relative flex h-20 items-center justify-between lg:h-24">
                <Link
                    href="#hero"
                    onClick={closeMenu}
                    className="group flex min-w-0 items-center gap-2.5 sm:gap-3"
                >
                    <span className="size-3.5 shrink-0 rounded-full bg-primary shadow-[0_0_16px_rgba(0,56,255,0.55)] transition-transform duration-300 group-hover:scale-110 sm:size-4" />
                    <span className="truncate font-display text-[15px] font-bold tracking-tight text-foreground sm:text-body">
                        Pavel Strelchenia
                    </span>
                </Link>

                <nav aria-label="Primary navigation" className="hidden lg:block">
                    <ul className="flex items-center gap-8 font-sans text-small font-medium text-[#0D0F14]/80 xl:gap-11">
                        {navigationItems.map((item, index) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    aria-current={index === 0 ? "location" : undefined}
                                    className={`flex items-center gap-2 py-1 transition-[color,font-weight] duration-300 hover:font-semibold hover:text-primary ${index === 0 ? "font-semibold text-foreground" : ""}`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`size-1.5 rounded-full bg-primary ${index === 0 ? "" : "opacity-0"}`}
                                    />
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-white/55 px-3 py-2 font-sans text-xs font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary hover:bg-white/90 hover:text-primary sm:px-4 sm:text-small lg:gap-2.5 lg:px-5 lg:py-2.5"
                    >
                        <svg
                            aria-hidden="true"
                            className="size-3.5 opacity-80"
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                        >
                            <path
                                d="M8 2.5v7.5m0 0L5.2 7.2M8 10l2.8-2.8M3 12.5h10"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        <span className="hidden sm:inline">Download CV</span>
                        <span className="sm:hidden">CV</span>
                    </Link>

                    <button
                        type="button"
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        className="flex size-10 items-center justify-center rounded-full border border-border bg-white/65 text-foreground backdrop-blur-md transition-colors hover:border-primary hover:text-primary focus-visible:outline-offset-4 lg:hidden"
                    >
                        <span className="relative flex h-3.5 w-4 flex-col justify-between">
                            <span
                                className={`h-px w-full origin-left bg-current transition-transform duration-200 ${isMenuOpen ? "translate-y-[1px] rotate-45" : ""}`}
                            />
                            <span
                                className={`h-px w-full bg-current transition-opacity duration-200 ${isMenuOpen ? "opacity-0" : "opacity-100"}`}
                            />
                            <span
                                className={`h-px w-full origin-left bg-current transition-transform duration-200 ${isMenuOpen ? "-translate-y-[1px] -rotate-45" : ""}`}
                            />
                        </span>
                    </button>
                </div>

                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    aria-hidden={!isMenuOpen}
                    className={`absolute left-5 right-5 top-[calc(100%-5px)] rounded-2xl border border-border bg-white/95 p-3 shadow-[0_18px_50px_-24px_rgba(13,15,20,0.3)] backdrop-blur-xl transition-all duration-200 sm:left-10 sm:right-10 lg:hidden ${isMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0 pointer-events-none"}`}
                >
                    <ul className="flex flex-col">
                        {navigationItems.map((item, index) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    tabIndex={isMenuOpen ? 0 : -1}
                                    onClick={closeMenu}
                                    className={`flex min-h-12 items-center gap-3 rounded-xl px-3 font-sans text-sm font-medium transition-colors hover:bg-primary/5 hover:text-primary ${index === 0 ? "text-primary" : "text-foreground"}`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`size-1.5 rounded-full bg-primary ${index === 0 ? "" : "opacity-0"}`}
                                    />
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </Container>
        </header>
    );
};

export default Header;
