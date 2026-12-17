import Container from "@/components/layout/container";
import Link from "next/link";

const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
            <Container className="flex h-24 items-center justify-between">
                {/* Brand */}
                <Link href="#hero" className="group flex items-center gap-3">
                    <span className="size-4 rounded-full bg-primary shadow-[0_0_16px_rgba(0,56,255,0.55)] transition-transform duration-300 group-hover:scale-110" />

                    <span className="font-display text-body font-bold tracking-tight text-foreground">
                        Pavel Strelchenia
                    </span>
                </Link>

                {/* Navigation */}
                <nav aria-label="Primary navigation">
                    <ul className="flex items-center gap-11 font-sans text-small font-medium text-[#0D0F14]/80">
                        <li>
                            <Link
                                href="#about"
                                aria-current="location"
                                className="flex items-center gap-2 py-1 font-semibold text-foreground transition-colors duration-300 hover:text-primary"
                            >
                                <span className="size-1.5 rounded-full bg-primary" />
                                About
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="#tech-stack"
                                className="flex items-center gap-2 py-1 transition-[color,font-weight] duration-300 hover:font-semibold hover:text-primary"
                            >
                                <span className="size-1.5 rounded-full bg-primary opacity-0" />
                                Tech Stack
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="#projects"
                                className="flex items-center gap-2 py-1 transition-[color,font-weight] duration-300 hover:font-semibold hover:text-primary"
                            >
                                <span className="size-1.5 rounded-full bg-primary opacity-0" />
                                Projects
                            </Link>
                        </li>

                        <li>
                            <Link
                                href="#contact"
                                className="flex items-center gap-2 py-1 transition-[color,font-weight] duration-300 hover:font-semibold hover:text-primary"
                            >
                                <span className="size-1.5 rounded-full bg-primary opacity-0" />
                                Contact
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Download CV */}
                <Link
                    href="/"
                    className="inline-flex items-center gap-2.5 rounded-full border border-border bg-white/55 px-5 py-2.5 font-sans text-small font-medium text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary hover:bg-white/90 hover:text-primary"
                >
                    <svg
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

                    <span>Download CV</span>
                </Link>
            </Container>
        </header>
    );
};

export default Header;
