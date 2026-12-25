import "@/styles/home.css";
import Link from "next/link";
import {
    heroHeadline,
    heroMetrics,
    ctoTrajectory,
} from "@/data/portfolioContent";

export const Home = () => {
    const currentStageIndex = ctoTrajectory.findIndex((item) => item.current);

    return (
        <section className="home section-shell" id="home">
            <div className="home-copy reveal-up">
                <p className="eyebrow">
                    Software engineer at Viridium · systems thinker
                </p>
                <h1 className="hero-headline-delayed">{heroHeadline}</h1>
                <p className="home-description">
                    I build through the full chain: customer, interface,
                    backend, infrastructure, data, and tradeoffs. My goal is
                    not feature output. My goal is reliable system behavior.
                </p>
                <div className="home-actions flex">
                    <Link href={"#contact"} className="home-btn primary-btn">
                        Start a conversation
                    </Link>
                    <Link href="#case-studies" className="home-btn secondary-btn">
                        Read the case studies
                    </Link>
                    <a
                        href="/Dayanand-Jagtap-Resume.pdf"
                        className="home-btn secondary-btn"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Resume (PDF)
                    </a>
                </div>
                <div className="hero-metrics">
                    {heroMetrics.map((metric) => (
                        <article className="metric-card" key={metric.value}>
                            <strong>{metric.value}</strong>
                            <p>{metric.label}</p>
                        </article>
                    ))}
                </div>
            </div>

            <aside className="home-systemPanel">
                <div className="cto-trajectory">
                    <div className="trajectory-header">
                        <span>Journey</span>
                        <p>How my scope has grown, and where it&apos;s heading.</p>
                        <p className="journey-subtitle">Not behind the titles but building the capacity to handle complexity.</p>
                    </div>
                    <div className="trajectory-timeline">
                        {/* Data is chronological; render newest stage on top (5 → 1). */}
                        {[...ctoTrajectory].reverse().map((item, reverseIndex) => {
                            const index = ctoTrajectory.length - 1 - reverseIndex;
                            const status = item.current
                                ? "current"
                                : index > currentStageIndex
                                  ? "upcoming"
                                  : "completed";

                            return (
                                <div
                                    key={item.stage}
                                    className={`trajectory-step ${status}`}
                                >
                                    <div className="step-indicator">
                                        <span className="step-number">
                                            {index + 1}
                                        </span>
                                    </div>
                                    <div className="step-content">
                                        <h4>{item.stage}</h4>
                                        <p className="step-description">
                                            {item.description}
                                        </p>
                                        {item.highlights?.length > 0 && (
                                            <ul className="step-points">
                                                {item.highlights.map((point) => (
                                                    <li key={`${item.stage}-${point}`}>
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                        <p className="step-years">{item.years}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </aside>
        </section>
    );
};

export default Home;
