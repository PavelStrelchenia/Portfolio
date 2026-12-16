export default function Home() {
    return (
        <div>
            <section className="section-spacing">
                <div className="container-site shadow-soft transition-transform duration-normal ease-standard hover:scale-hover">
                    <h1 className="font-display text-5xl font-bold tracking-tight-display">
                        Frontend Developer
                    </h1>

                    <p className="font-sans text-muted">
                        Building modern web applications.
                    </p>

                    <span className="font-mono tracking-wide-tech">
                        AVAILABLE FOR WORK
                    </span>

                    <div className="transition-transform duration-normal ease-standard hover:-translate-y-hover-lift">
                        <button className="transition-colors duration-fast">
                            Contact me
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
