import Container from "@/components/layout/container";
import Link from "next/link";

export default function HeroSection() {
    return (
        <section
            aria-labelledby="hero-title"
            className="relative isolate overflow-hidden hero-atmosphere min-h-screen"
        >
            {/* Background */}
            <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none z-0"
            >
                <div className="architectural-grid absolute inset-0 opacity-85"></div>

                <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.3)_0%,rgba(99,102,241,0.18)_40%,transparent_70%)]"></div>
            </div>

            <Container className="relative z-20">
                {/* Main Content */}
                <div className="flex flex-col gap-8">
                    {/* Hero content */}
                    <p className="text-caption text-foreground opacity-85 font-mono">
                        JUNIOR FRONTEND DEVELOPER
                    </p>

                    <h1
                        id="hero-title"
                        className="text-foreground text-hero font-display font-extrabold leading-[0.94]"
                    >
                        <span className="inline-flex items-center gap-4 sm:gap-6">
                            Pavel
                            <svg
                                aria-hidden="true"
                                className="w-7 h-7 sm:w-9 sm:h-9 text-primary shrink-0 -mt-1"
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

                        <span className="block mt-1">Strelchenya</span>
                    </h1>

                    <p className="text-small text-foreground opacity-85 font-mono max-w-[400px]">
                        I craft fast, scalable and user-friendly web
                        applications with modern technologies.
                    </p>

                    <Link
                        href={"/"}
                        className="text-body text-foreground font-display mt-10 inline-flex items-center gap-5"
                    >
                        <div className="w-14 h-14 bg-primary rounded-full"></div>
                        Explore my CV
                    </Link>
                </div>

                {/* Bottom Content */}
                <div>
                    {/* Scroll indicator */}
                    {/* Tech Stack Dock */}
                </div>
            </Container>

            {/* Decorative Mountain */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 w-[340px] sm:w-[540px] lg:w-[760px] h-[140px] sm:h-[210px] lg:h-[255px] z-10 select-none max-[580px]:h-[90px]"
            >
                <svg
                    viewBox="0 0 820 280"
                    fill="none"
                    className="w-full h-full"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient
                            id="rockMain"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                        >
                            <stop offset="0%" stopColor="#3E424B" />
                            <stop offset="28%" stopColor="#1B1D22" />
                            <stop offset="72%" stopColor="#0C0D10" />
                            <stop offset="100%" stopColor="#050608" />
                        </linearGradient>

                        <linearGradient
                            id="rockFacetLight"
                            x1="0%"
                            y1="0%"
                            x2="80%"
                            y2="100%"
                        >
                            <stop
                                offset="0%"
                                stopColor="#9CA3AF"
                                stopOpacity="0.85"
                            />
                            <stop
                                offset="45%"
                                stopColor="#4B5563"
                                stopOpacity="0.55"
                            />
                            <stop
                                offset="100%"
                                stopColor="#111318"
                                stopOpacity="0.1"
                            />
                        </linearGradient>

                        <linearGradient
                            id="rockRidgeHighlight"
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="35%"
                        >
                            <stop
                                offset="0%"
                                stopColor="#E5E7EB"
                                stopOpacity="0.9"
                            />
                            <stop
                                offset="55%"
                                stopColor="#6B7280"
                                stopOpacity="0.4"
                            />
                            <stop
                                offset="100%"
                                stopColor="#111318"
                                stopOpacity="0"
                            />
                        </linearGradient>
                    </defs>

                    <polygon
                        points="0,12 76,58 148,108 214,132 252,115 322,126 410,164 510,204 635,244 745,280 0,280"
                        fill="url(#rockMain)"
                    />

                    <polygon
                        points="0,12 76,58 54,118 0,95"
                        fill="url(#rockFacetLight)"
                    />

                    <polygon
                        points="76,58 148,108 112,155 54,118"
                        fill="#14161B"
                    />

                    <polygon
                        points="76,58 148,108 134,116 68,72"
                        fill="url(#rockRidgeHighlight)"
                    />

                    <polygon
                        points="252,115 322,126 296,178 218,164"
                        fill="url(#rockFacetLight)"
                        opacity="0.7"
                    />

                    <polygon
                        points="322,126 410,164 368,215 296,178"
                        fill="#0B0C0F"
                    />

                    <polygon
                        points="410,164 510,204 468,246 368,215"
                        fill="url(#rockFacetLight)"
                        opacity="0.45"
                    />

                    <polygon
                        points="148,108 214,132 192,195 112,155"
                        fill="#23262E"
                        opacity="0.8"
                    />

                    <polygon
                        points="510,204 635,244 590,280 468,246"
                        fill="#171920"
                    />
                </svg>
            </div>
        </section>
    );
}
