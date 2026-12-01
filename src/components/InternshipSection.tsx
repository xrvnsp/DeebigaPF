import { Building2, CheckCircle2, Clock } from "lucide-react";
import { RESUME_DATA } from "../data/resume";

export function InternshipSection() {
  const { internship } = RESUME_DATA;

  return (
    <section id="internship" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">Clinical Training</span>
        <h2 className="section-heading">Clinical Internship Experience</h2>
        <p className="section-lead">
          Hands-on hospital laboratory exposure spanning specimen collection, pathogen
          isolation from clinical blood samples, and molecular diagnostic workflows.
        </p>

        <article className="clinical-card internship-panel">
          <div className="internship-top">
            <div>
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--ink-primary)",
                  marginBottom: "0.35rem",
                }}
              >
                {internship.role}
              </h3>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  color: "var(--teal-deep)",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                }}
              >
                <Building2 size={16} />
                <span>{internship.institution}</span>
              </div>
            </div>

            <span className="duration-chip">
              <Clock size={15} />
              <span>{internship.duration}</span>
            </span>
          </div>

          <div className="workflow-grid">
            {internship.workflow.map((item) => (
              <div key={item.step} className="workflow-step">
                <div className="workflow-step-num">STAGE {item.step}</div>
                <h4 className="workflow-step-title">{item.title}</h4>
                <p className="workflow-step-detail">{item.detail}</p>
              </div>
            ))}
          </div>

          <ul className="checklist-ul">
            {internship.bullets.map((bullet) => (
              <li key={bullet} className="checklist-li">
                <CheckCircle2
                  size={17}
                  color="#0f766e"
                  style={{ flexShrink: 0, marginTop: "0.18rem" }}
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
