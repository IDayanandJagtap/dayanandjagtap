import "@/styles/project.css";
import { caseStudies } from "@/data/caseStudies";
import CaseStudyCard from "./ProjectHelpers/CaseStudyCard";

const ProjectSection = () => {
    return (
        <section className="project section-shell" id="case-studies">
            <header className="section-heading">
                <p className="eyebrow">Case studies</p>
                <h2>Case studies first, screenshots second.</h2>
                <p>
                    A few systems I&apos;ve designed and built, written up at the
                    level that actually matters: the problem, the decisions, and
                    the tradeoffs. Open one to read the full story.
                </p>
            </header>

            <div className="case-study-grid">
                {caseStudies.map((caseStudy, index) => (
                    <CaseStudyCard
                        key={caseStudy.slug}
                        caseStudy={caseStudy}
                        position={index + 1}
                        total={caseStudies.length}
                    />
                ))}
            </div>
        </section>
    );
};

export default ProjectSection;
