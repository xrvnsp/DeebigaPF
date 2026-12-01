import { GraduationCap } from "lucide-react";
import { RESUME_DATA } from "../data/resume";
import { SpotlightCard } from "./reactbits/SpotlightCard";

export function EducationSection() {
  return (
    <section id="education" className="section-block">
      <div className="container-shell">
        <span className="section-kicker">Academic Background</span>
        <h2 className="section-heading">Education</h2>
        <p className="section-lead">
          Focused academic progression in microbiology and life sciences with strong
          laboratory and theoretical grounding.
        </p>

        <div className="education-grid">
          {RESUME_DATA.education.map((edu) => (
            <SpotlightCard key={edu.degree} className="clinical-card education-card">
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    marginBottom: "0.9rem",
                  }}
                >
                  <span className="strength-icon-box">
                    <GraduationCap size={18} />
                  </span>
                  <span className="edu-period">{edu.period}</span>
                </div>

                {edu.highlight && (
                  <div
                    style={{
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      color: "var(--ink-muted)",
                      marginBottom: "0.3rem",
                    }}
                  >
                    {edu.highlight}
                  </div>
                )}

                <h3
                  style={{
                    fontSize: "1.18rem",
                    fontWeight: 700,
                    marginBottom: "0.35rem",
                  }}
                >
                  {edu.degree}
                </h3>

                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--ink-secondary)",
                    marginBottom: 0,
                  }}
                >
                  {edu.institution}
                </p>
              </div>

              <div className="edu-score-box">
                <span className="edu-score-label">{edu.scoreLabel}</span>
                <span className="edu-score-val">{edu.scoreValue}</span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
