import Link from "next/link";
import "@/styles/experience.css";
import { caseStudies } from "@/data/caseStudies";
import { education, experience } from "@/data/portfolioContent";

// "2024-05" → "2 yrs 7 mos" as of now. The page is static, so this is
// rendered at build time and re-computed on the client, so it stays current.
const formatTenure = (start) => {
    const [year, month] = start.split("-").map(Number);
    const now = new Date();
    const totalMonths =
        (now.getFullYear() - year) * 12 + (now.getMonth() + 1 - month);
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts = [];
    if (years > 0) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
    if (months > 0) parts.push(`${months} mo${months > 1 ? "s" : ""}`);
    return parts.join(" ");
};

const Experience = () => {
    return (
        <section className="experience section-shell fade-in" id="experience">
            <header className="section-heading">
                <p className="eyebrow">Experience</p>
                <h2>Work behind the systems.</h2>
                <p>
                    Production backend work, from system design and delivery
                    planning to reliable multi-tenant workflows.
                </p>
            </header>

            <div className="experience-roles">
                {experience.map((company) => {
                    const companyCaseStudies = caseStudies.filter((caseStudy) =>
                        company.caseStudies?.includes(caseStudy.slug),
                    );

                    return (
                        <article className="experience-role" key={company.company}>
                            <header className="experience-role-header">
                                <div>
                                    <h3>{company.company}</h3>
                                    {company.location && (
                                        <p className="experience-location">
                                            {company.location}
                                        </p>
                                    )}
                                </div>
                                <p className="experience-period">
                                    {company.period}
                                    {company.start && (
                                        <span suppressHydrationWarning>
                                            {formatTenure(company.start)}
                                        </span>
                                    )}
                                </p>
                            </header>

                            {company.summary && (
                                <p className="experience-summary">
                                    {company.summary}
                                </p>
                            )}

                            <ol className="experience-timeline">
                                {company.roles.map((role) => (
                                    <li className="experience-step" key={role.title}>
                                        <div className="experience-step-header">
                                            <h4>{role.title}</h4>
                                            <span>{role.period}</span>
                                        </div>

                                        {role.bullets?.length > 0 && (
                                            <ul className="experience-bullets">
                                                {role.bullets.map((bullet) => (
                                                    <li key={bullet}>{bullet}</li>
                                                ))}
                                            </ul>
                                        )}

                                        {role.note && (
                                            <p className="experience-summary experience-note">
                                                {role.note}
                                            </p>
                                        )}

                                        {role.stack && (
                                            <p className="experience-stack">
                                                <strong>Stack</strong>
                                                {role.stack.join(" · ")}
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ol>

                            {companyCaseStudies.length > 0 && (
                                <div className="experience-case-studies">
                                    <h4>Case studies</h4>
                                    <ul>
                                        {companyCaseStudies.map((caseStudy) => (
                                            <li key={caseStudy.slug}>
                                                <Link
                                                    href={`/case-studies/${caseStudy.slug}`}
                                                >
                                                    {caseStudy.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </article>
                    );
                })}
            </div>

            <aside className="experience-education">
                <h3>Education</h3>
                {education.map((entry) => (
                    <p key={entry.degree}>
                        <strong>{entry.degree}</strong>
                        {entry.school && <span>{entry.school}</span>}
                        <span>{entry.period}</span>
                    </p>
                ))}
            </aside>
        </section>
    );
};

export default Experience;
