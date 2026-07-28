import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__dots" aria-hidden="true" />
      <div className="hero__rings" aria-hidden="true" />
      <div className="hero__watermark" aria-hidden="true">
        1943
      </div>
      <div className="hero__icons" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <span className="hero__icon-box" key={i} />
        ))}
      </div>
      <span className="hero__est" aria-hidden="true">
        EST.
      </span>

      <div className="hero__eyebrow">
        <span className="hero__eyebrow-line" />
        <span className="hero__eyebrow-text">
          <span className="hero__diamond">✦</span> Egyptian Cinema Icon{" "}
          <span className="hero__diamond">✦</span>
        </span>
        <span className="hero__eyebrow-line" />
      </div>

      <div className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__diamond">◆</span> Cairo, 1943{" "}
            <span className="hero__diamond">◆</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-line hero__title-line--fill">
              Soad
            </span>
            <span className="hero__title-line hero__title-line--outline">
              Hosny
            </span>
          </h1>

          <div className="hero__divider" />

          <p className="hero__name-ar">سعاد حسني</p>
          <p className="hero__tagline">The Little Sparrow of Egypt</p>
          <p className="hero__dates-ar">١٩٤٣ – ٢٠٠١ · القاهرة</p>

          <div className="hero__actions">
            <button className="hero__btn-primary">
              <span className="hero__play">▶</span> View Films
            </button>
            <a href="#biography" className="hero__btn-link">
              Read Bio <span className="hero__chevron">›</span>
            </a>
          </div>
        </div>

       
        <div className="hero__media">
          <div className="hero__filmstrip" aria-hidden="true" />

          <div className="hero__stamp" aria-hidden="true">
            <span>CAIRO</span>
            <span>1943</span>
          </div>

          <div className="hero__photo hero__photo--bw">
            <img src="/src/assets/images/portrait-bw.jpg" alt="Soad Hosny black and white portrait" />
          </div>

          <div className="hero__photo hero__photo--color">
            <img src="/src/assets/images/portrait-color.jpg" alt="Soad Hosny portrait" />
            <div className="hero__tag">
              <span className="hero__diamond">◆</span> Cinema Legend{" "}
              <span className="hero__diamond">◆</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll">
        <span>SCROLL</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}

export default Hero;
