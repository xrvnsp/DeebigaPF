import { Award, BookOpen, Copy, ShieldCheck, Sparkles, TestTube2 } from "lucide-react";
import { RESUME_DATA } from "../data/resume";
import { DecryptedText } from "./reactbits/DecryptedText";
import { SpotlightCard } from "./reactbits/SpotlightCard";

interface PublicationAndStrengthsProps {
  onCopy: (text: string, label: string) => void;
}

const STRENGTH_ICONS = [Sparkles, TestTube2, ShieldCheck];

export function PublicationAndStrengths({ onCopy }: PublicationAndStrengthsProps) {
  const { publication, strengths } = RESUME_DATA;

  return (
    <section
      id="publication"
      className="section-block"
      style={{
        backgroundColor: "rgba(237, 245, 246, 0.45)",
        borderTop: "1px solid var(--border-hairline)",
      }}
    >
      <div className="container-shell">
        <div className="pub-strengths-layout">
          <div>
            <span className="section-kicker">Academic Contribution</span>
            <h2 className="section-heading">Publication</h2>

            <SpotlightCard className="clinical-card pub-card">
              <div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    marginBottom: "1rem",
                  }}
                >
                  <span className="duration-chip">
                    <BookOpen size={14} />
                    <span>Book Chapter · {publication.year}</span>
                  </span>
                  <span className="skill-code">
                    <DecryptedText text={`ISBN: ${publication.isbn}`} />
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.22rem",
                    fontWeight: 700,
                    lineHeight: 1.35,
                    marginBottom: "0.75rem",
                  }}
                >
                  {publication.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--teal-deep)",
                    fontWeight: 600,
                    marginBottom: "0.4rem",
                  }}
                >
                  {publication.authors}
                </p>

                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--ink-secondary)",
                    marginBottom: "1rem",
                  }}
                >
                  {publication.book}
                </p>

                <div className="pub-quote">{publication.fullCitation}</div>
              </div>

              <div className="no-print">
                <button
                  type="button"
                  className="btn-secondary btn-compact"
                  onClick={() => onCopy(publication.fullCitation, "Citation")}
                >
                  <Copy size={14} />
                  <span>Copy Citation</span>
                </button>
              </div>
            </SpotlightCard>
          </div>

          <div>
            <span className="section-kicker">Core Attributes</span>
            <h2 className="section-heading">Professional Strengths</h2>

            <div className="strengths-stack">
              {strengths.map((strength, idx) => {
                const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length] ?? Award;
                return (
                  <SpotlightCard key={strength.title} className="clinical-card strength-card">
                    <span className="strength-icon-box">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3
                        style={{
                          fontSize: "1rem",
                          fontWeight: 700,
                          marginBottom: "0.25rem",
                        }}
                      >
                        {strength.title}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--ink-secondary)",
                          marginBottom: 0,
                          lineHeight: 1.55,
                        }}
                      >
                        {strength.description}
                      </p>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
