import { Copy, ExternalLink, Mail, Phone } from "lucide-react";
import { RESUME_DATA } from "../data/resume";

interface ContactFooterProps {
  onCopy: (text: string, label: string) => void;
}

export function ContactFooter({ onCopy }: ContactFooterProps) {
  const { contact, displayName } = RESUME_DATA;

  return (
    <footer id="contact" className="contact-section">
      <div className="container-shell">
        <div className="contact-banner">
          <div style={{ maxWidth: "56ch" }}>
            <div
              className="font-mono-lab"
              style={{
                fontSize: "0.74rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#99f6e4",
                marginBottom: "0.5rem",
              }}
            >
              Open for Hospital &amp; Clinical Microbiology Roles
            </div>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                marginBottom: "0.5rem",
              }}
            >
              Connect with {displayName}
            </h2>
            <p
              style={{
                color: "rgba(255, 255, 255, 0.86)",
                fontSize: "0.95rem",
                marginBottom: 0,
              }}
            >
              Available for clinical laboratory, diagnostic microbiology, and infection
              control opportunities.
            </p>
          </div>

          <div className="contact-grid-buttons no-print">
            <a href={contact.emailHref} className="contact-pill-btn">
              <Mail size={16} />
              <span>{contact.email}</span>
            </a>

            <button
              type="button"
              className="contact-pill-btn"
              onClick={() => onCopy(contact.email, "Email address")}
              aria-label="Copy email address"
            >
              <Copy size={15} />
              <span>Copy Email</span>
            </button>

            <a href={contact.phoneHref} className="contact-pill-btn">
              <Phone size={16} />
              <span>{contact.phoneDisplay}</span>
            </a>

            <a
              href={contact.linkedinHref}
              target="_blank"
              rel="noreferrer"
              className="contact-pill-btn"
            >
              <span>LinkedIn</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {displayName} · M.Sc. Microbiology · Clinical Diagnostics &amp; Laboratory
            Quality
          </span>
          <span className="font-mono-lab">
            {contact.phoneDisplay} · {contact.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
