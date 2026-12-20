const steps = [
    {
        number: "01",
        title: "Discover",
        description: "Idea & requirements",
        side: "left",
    },
    {
        number: "02",
        title: "Plan",
        description: "Structure & user flow",
        side: "right",
    },
    {
        number: "03",
        title: "Design",
        description: "Interface & experience",
        side: "left",
    },
    {
        number: "04",
        title: "Develop",
        description: "Code & functionality",
        side: "right",
    },
    {
        number: "05",
        title: "Refine",
        description: "Testing & optimization",
        side: "left",
    },
    {
        number: "06",
        title: "Launch",
        description: "Ready for the real world",
        side: "right",
    },
] as const;

export default function HeroVisual() {
    return (
        <div className="relative mx-auto flex h-full w-full max-w-[560px] flex-col items-center justify-center px-4">
            <header className="mb-5 w-full text-center">
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-primary">
                    The workflow
                </p>
                <h2 className="mt-2 font-display text-[clamp(23px,2.4vw,32px)] font-semibold tracking-[-0.045em] text-foreground">
                    From idea to product<span className="text-primary">.</span>
                </h2>
            </header>

            <div className="relative w-full max-w-[470px]">
                <div
                    aria-hidden="true"
                    className="absolute bottom-5 left-1/2 top-5 w-px -translate-x-1/2 bg-foreground/10"
                />

                {/* The cobalt marker travels through every workflow stage. */}
                <span
                    aria-hidden="true"
                    className="workflow-marker pointer-events-none absolute left-[calc(50%+6px)] top-[21px] z-20 h-3.5 w-3.5 -translate-x-1/2 rounded-full border border-white/80 bg-primary shadow-[0_0_0_4px_rgba(0,56,255,0.10),0_0_16px_rgba(0,56,255,0.38)]"
                />

                <ol className="relative flex flex-col gap-1.5">
                    {steps.map((step) => {
                        const isLeft = step.side === "left";

                        return (
                            <li
                                key={step.number}
                                className={`relative flex h-[56px] min-h-[56px] w-1/2 items-center ${isLeft ? "self-start justify-end pr-7 text-right" : "self-end justify-start pl-7 text-left"}`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`absolute top-1/2 z-10 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-foreground/25 bg-background ${isLeft ? "right-[-7px]" : "left-[-7px]"}`}
                                />

                                <div>
                                    <p className="font-mono text-[10px] tracking-[0.18em] text-foreground/40">
                                        STEP {step.number}
                                    </p>
                                    <h3 className="mt-0.5 font-display text-[18px] font-semibold tracking-[-0.035em] text-foreground">
                                        {step.title}
                                    </h3>
                                    <p className="mt-0 font-mono text-[10px] leading-relaxed text-foreground/55 sm:text-[11px]">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
}
