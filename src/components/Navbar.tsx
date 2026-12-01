import { useState } from "react";
import { Download, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Overview", href: "#overview" },
  { label: "Clinical Internship", href: "#internship" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Publication", href: "#publication" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header no-print">
      <div className="container-shell">
        <div className="header-inner">
          <a href="#overview" className="brand-mark">
            <span className="brand-badge" aria-hidden="true">
              SD
            </span>
            <span className="brand-text">
              <span className="brand-name">S. Deebiga</span>
              <span className="brand-sub">Clinical Microbiology</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              href="/S-Deebiga-Resume.pdf"
              download="S-Deebiga-Resume.pdf"
              className="btn-secondary btn-compact"
            >
              <Download size={15} />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-drawer" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
