import Container from "@/components/layout/container";
import Link from "next/link";
import HeroVisual from "./hero-visual";

export default function HeroSection() {
    return (
        <section
            id="hero"
            aria-labelledby="hero-title"
            className="relative isolate min-h-screen overflow-hidden bg-background pb-28 pt-28 sm:pt-32 lg:pt-35"
        >
            {/* Architectural background grid */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
            >
                <div className="architectural-grid absolute inset-0 opacity-85" />
            </div>

            {/* Desktop workflow visual */}
            <div className="pointer-events-none absolute bottom-24 right-11 top-35 z-10 hidden w-[48%] lg:block">
                <div className="pointer-events-auto absolute inset-0">
                    <HeroVisual />
                </div>
            </div>

            {/* Hero introduction */}
            <div className="pointer-events-none relative z-20">
                <Container>
                    <div className="pointer-events-auto flex w-fit max-w-full flex-col items-start gap-6 sm:gap-8">
                        <p className="font-mono text-[10px] tracking-[0.16em] text-foreground/85 sm:text-caption sm:tracking-[0.08em]">
                            JUNIOR FRONTEND DEVELOPER
                        </p>

                        <h1
                            id="hero-title"
                            className="max-w-full font-display text-[clamp(2.65rem,10.5vw,6.25rem)] font-extrabold leading-[0.94] tracking-[-0.06em] text-foreground"
                        >
                            <span className="inline-flex items-center gap-3 sm:gap-5">
                                Pavel
                                <svg
                                    aria-hidden="true"
                                    className="-mt-1 h-6 w-6 shrink-0 text-primary sm:h-9 sm:w-9"
                                    viewBox="0 0 36 36"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                >
                                    <line x1="18" y1="2" x2="18" y2="34" />
                                    <line x1="2" y1="18" x2="34" y2="18" />
                                    <line x1="6.7" y1="6.7" x2="29.3" y2="29.3" />
                                    <line x1="29.3" y1="6.7" x2="6.7" y2="29.3" />
                                </svg>
                            </span>
                            <span className="mt-1 block whitespace-nowrap">
                                Strelchenya
                            </span>
                        </h1>

                        <p className="mt-1 max-w-[400px] font-mono text-[13px] leading-relaxed text-foreground/85 sm:text-small">
                            I craft fast, scalable and user-friendly web
                            applications with modern technologies.
                        </p>

                        <Link
                            href="/"
                            className="group mt-2 inline-flex min-h-14 w-fit items-center gap-4 self-center font-display text-sm text-foreground transition-colors duration-300 hover:text-primary sm:mt-4 sm:self-start sm:gap-5 sm:text-body"
                        >
                            <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#2860ff_0%,#1742d4_55%,#0b2a9e_100%)] text-white shadow-[0_8px_24px_-5px_rgba(40,96,255,0.45)] transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_18px_4px_rgba(40,96,255,0.28),0_12px_30px_-5px_rgba(40,96,255,0.55)] sm:size-14">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="size-5 transition-transform duration-300 group-hover:translate-x-1"
                                >
                                    <path d="M5 12h14m-6-6 6 6-6 6" />
                                </svg>
                            </span>
                            Explore my CV
                        </Link>
                    </div>
                </Container>
            </div>

            {/* Stacked workflow visual for mobile and tablet */}
            <div className="relative z-10 mt-12 h-[470px] w-full sm:mt-14 sm:h-[500px] lg:hidden">
                <HeroVisual />
            </div>

            {/* Scroll indicator */}
            <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-20 sm:bottom-7">
                <Container>
                    <Link
                        href="#about"
                        className="pointer-events-auto group mx-auto flex w-fit flex-col items-center gap-2 focus:outline-none sm:flex-row sm:gap-3.5"
                    >
                        <span className="flex h-[42px] w-6 items-start justify-center rounded-full border border-foreground/45 bg-white/35 pt-2.5 backdrop-blur-sm transition-colors group-hover:border-primary sm:h-[46px] sm:w-[26px]">
                            <span className="h-1.5 w-1.5 animate-scroll-dot rounded-full bg-foreground/80 transition-colors group-hover:bg-primary" />
                        </span>
                        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-foreground/80 transition-colors group-hover:text-primary sm:text-[10px] sm:tracking-[0.24em]">
                            SCROLL DOWN
                        </span>
                    </Link>
                </Container>
            </div>
        </section>
    );
}
