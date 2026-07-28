import "./Header.css";

function Header() {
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

     
        <nav className="header__nav">
          <a href="#biography" className="header__link">
            Biography
          </a>
          <a href="#filmography" className="header__link">
            Filmography
          </a>
          <a href="#legacy" className="header__link">
            Legacy
          </a>
          <a href="#gallery" className="header__link">
            Gallery
          </a>
        </nav>

     
        <div className="header__actions">
          <span className="header__diamond" aria-hidden="true">
            ✦
          </span>
          <button className="header__cta">Watch Films</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
