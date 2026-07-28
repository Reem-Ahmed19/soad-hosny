import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div className="footer__brand">
          <div className="footer__logo">SH</div>
          <div className="footer__brand-text">
            <span className="footer__title">Soad Hosny</span>
            <span className="footer__subtitle">1943 – 2001 · Cairo, Egypt</span>
          </div>
        </div>

        <div className="footer__tribute">
          <span className="footer__tribute-line">
            <span className="footer__diamond">✦</span> A Tribute to Egypt's
            Cinderella <span className="footer__diamond">✦</span>
          </span>
          <span className="footer__tribute-ar">سندريلا السينما المصرية</span>
        </div>

        <nav className="footer__nav">
          <a href="#filmography" className="footer__link">
            Films
          </a>
          <a href="#gallery" className="footer__link">
            Archive
          </a>
          <a href="#biography" className="footer__link">
            Biography
          </a>
        </nav>
      </div>

      <div className="footer__bottom">
        <span className="footer__diamond">✦</span> Tribute Archive ·
        Editorial Design Concept · Soad Hosny 1943 – 2001{" "}
        <span className="footer__diamond">✦</span>
      </div>
    </footer>
  );
}

export default Footer;
