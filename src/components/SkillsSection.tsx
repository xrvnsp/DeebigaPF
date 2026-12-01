import { useMemo, useState } from "react";
import { FlaskConical, Search, ShieldCheck, Stethoscope } from "lucide-react";
import { RESUME_DATA, type SkillDomain } from "../data/resume";
import { DecryptedText } from "./reactbits/DecryptedText";
import { SpotlightCard } from "./reactbits/SpotlightCard";

type FilterValue = "all" | SkillDomain["id"];

const DOMAIN_ICONS: Record<SkillDomain["id"], typeof FlaskConical> = {
  microbiological: FlaskConical,
  clinical: Stethoscope,
  quality: ShieldCheck,
};

export function SkillsSection() {
  const [selectedDomain, setSelectedDomain] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const filteredDomains = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return RESUME_DATA.skillDomains
      .filter((domain) => selectedDomain === "all" || domain.id === selectedDomain)
      .map((domain) => {
        if (!normalizedQuery) return domain;
        const matchingSkills = domain.skills.filter((skill) =>
          skill.toLowerCase().includes(normalizedQuery)
        );
        return { ...domain, skills: matchingSkills };
      })
      .filter((domain) => domain.skills.length > 0);
  }, [selectedDomain, query]);

  return (
    <section
      id="skills"
      className="section-block"
      style={{
        backgroundColor: "rgba(237, 245, 246, 0.45)",
        borderTop: "1px solid var(--border-hairline)",
        borderBottom: "1px solid var(--border-hairline)",
      }}
    >
      <div className="container-shell">
        <span className="section-kicker">Laboratory Competencies</span>
        <h2 className="section-heading">Technical Skills Matrix</h2>
        <p className="section-lead">
          Core bench microbiology, clinical diagnostic assays, and quality compliance
          protocols structured across three laboratory domains.
        </p>

        <div className="skills-toolbar no-print">
          <div className="filter-tabs" role="tablist" aria-label="Skill domains">
            <button
              type="button"
              role="tab"
              aria-selected={selectedDomain === "all"}
              className={`filter-tab ${selectedDomain === "all" ? "active" : ""}`}
              onClick={() => setSelectedDomain("all")}
            >
              All Domains (3)
            </button>
            {RESUME_DATA.skillDomains.map((domain) => (
              <button
                key={domain.id}
                type="button"
                role="tab"
                aria-selected={selectedDomain === domain.id}
                className={`filter-tab ${selectedDomain === domain.id ? "active" : ""}`}
                onClick={() => setSelectedDomain(domain.id)}
              >
                {domain.title}
              </button>
            ))}
          </div>

          <div className="skill-search-wrap">
            <Search size={15} className="skill-search-icon" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills (ELISA, PCR, GLP)..."
              aria-label="Filter technical skills"
              className="skill-search-input"
            />
          </div>
        </div>

        {filteredDomains.length === 0 ? (
          <div className="clinical-card" style={{ padding: "2rem", textAlign: "center" }}>
            <p style={{ color: "var(--ink-secondary)", marginBottom: "0.75rem" }}>
              No laboratory techniques matched "{query}".
            </p>
            <button
              type="button"
              className="btn-secondary btn-compact"
              onClick={() => {
                setQuery("");
                setSelectedDomain("all");
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div
            className={`skills-grid ${
              filteredDomains.length === 1 ? "single-view" : ""
            }`}
          >
            {filteredDomains.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.id];
              return (
                <SpotlightCard key={domain.id} className="clinical-card skill-domain-card">
                  <div className="skill-domain-header">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.65rem",
                      }}
                    >
                      <span className="strength-icon-box">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3
                          style={{
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            marginBottom: "0.15rem",
                          }}
                        >
                          {domain.title}
                        </h3>
                        <p
                          style={{
                            fontSize: "0.8rem",
                            color: "var(--ink-muted)",
                            marginBottom: 0,
                          }}
                        >
                          {domain.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="skill-code">
                      <DecryptedText text={domain.code} />
                    </span>
                  </div>

                  <div className="skill-pill-list">
                    {domain.skills.map((skill) => (
                      <span key={skill} className="skill-pill">
                        <span className="skill-pill-dot" aria-hidden="true" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
