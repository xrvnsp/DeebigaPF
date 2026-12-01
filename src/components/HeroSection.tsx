import { Copy, ExternalLink, Mail, Microscope, Phone } from "lucide-react";
import { RESUME_DATA } from "../data/resume";
import { BlurText } from "./reactbits/BlurText";
import { CountUp } from "./reactbits/CountUp";
import { DotGrid } from "./reactbits/DotGrid";
import { ShinyText } from "./reactbits/ShinyText";
import { SpotlightCard } from "./reactbits/SpotlightCard";

interface HeroSectionProps {
  onCopy: (text: string, label: string) => void;
}

export function HeroSection({ onCopy }: HeroSectionProps) {
  const { contact, displayName, roleTitle, focusArea, objective, snapshotMetrics } =
    RESUME_DATA;

  return (
    <section id="overview" className="hero-section">
      <DotGrid />
      <div className="petri-ring no-print" aria-hidden="true" />
      <div className="container-shell">
        <div className="hero-grid">
          <div>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <ShinyText text={focusArea} speedSeconds={5} />
            </div>

            <h1 className="hero-title">
              <BlurText text={displayName} delay={90} animateBy="words" />
            </h1>
            <p className="hero-subtitle">{roleTitle}</p>
            <p className="hero-objective">{objective}</p>

            <div className="hero-actions no-print">
              <a href={contact.emailHref} className="btn-primary">
                <Mail size={16} />
                <span>Email Deebiga</span>
              </a>

              <a
                href={contact.linkedinHref}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <span>LinkedIn</span>
                <ExternalLink size={15} />
              </a>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => onCopy(contact.phoneDisplay, "Phone number")}
              >
                <Copy size={15} />
                <span>Copy Phone</span>
              </button>
            </div>

            <div className="hero-meta-strip">
              <span className="hero-meta-item">
                <Phone size={14} color="#0f766e" />
                <span>{contact.phoneDisplay}</span>
              </span>
              <span className="hero-meta-item">
                <Mail size={14} color="#0f766e" />
                <span>{contact.email}</span>
              </span>
              <span className="hero-meta-item">
                <Microscope size={14} color="#0f766e" />
                <span>Hospital Diagnostics &amp; Infection Control</span>
              </span>
            </div>
          </div>

          <SpotlightCard className="clinical-card dossier-card">
            <div className="dossier-header">
              <span className="dossier-title">Clinical Profile Summary</span>
              <span className="dossier-badge">GLP / GMP</span>
            </div>

            <div className="metrics-grid">
              {snapshotMetrics.map((metric) => (
                <div key={metric.label} className="metric-box">
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">
                    {metric.countUp ? (
                      <CountUp
                        from={metric.countUp.from}
                        to={metric.countUp.to}
                        decimals={metric.countUp.decimals ?? 0}
                        suffix={metric.countUp.suffix ?? ""}
                      />
                    ) : (
                      metric.value
                    )}
                  </div>
                  <div className="metric-detail">{metric.detail}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
