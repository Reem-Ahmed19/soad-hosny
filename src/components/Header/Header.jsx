import { useState } from "react";
import "./Header.css";

const LINKS = [
  { href: "#biography", label: "Biography" },
  { href: "#filmography", label: "Filmography" },
  { href: "#legacy", label: "Legacy" },
  { href: "#gallery", label: "Gallery" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
      
        <div className="header__brand">
          <div className="header__logo">SH</div>
          <div className="header__brand-text">
            <span className="header__title">Soad Hosny</span>
            <span className="header__title-ar">سعاد حسني</span>
          </div>
        </div>

    
        <nav className={`header__nav ${menuOpen ? "header__nav--open" : ""}`}>
          {LINKS.map((link) => (
            <a
              href={link.href}
              className="header__link"
              key={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button className="header__cta header__cta--mobile">
            Watch Films
          </button>
        </nav>

    
        <div className="header__actions">
          <span className="header__diamond" aria-hidden="true">
            ✦
          </span>
          <button className="header__cta">Watch Films</button>
          <button
            className={`header__burger ${menuOpen ? "header__burger--open" : ""}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
