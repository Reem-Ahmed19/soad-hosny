import "./Biography.css";

function Biography() {
  return (
    <section className="bio">
      <div className="bio__inner">
     
        <div className="bio__content">
          <div className="bio__eyebrow">
            <span className="bio__eyebrow-line" />
            <span className="bio__diamond">✦</span>
            <span className="bio__eyebrow-text">01 — Biography</span>
          </div>

          <blockquote className="bio__quote">
            "She wasn't just a star — she was the mirror of an entire
            generation's longing."
          </blockquote>

          <p className="bio__paragraph">
            Born Soad Mohamed Hosny on January 26, 1943, in Cairo, Egypt, she
            became one of the most celebrated actresses in the history of
            Arabic cinema. With a career spanning four decades and over 83
            films, she earned the adoration of millions across the Arab world
            and beyond.
          </p>

          <p className="bio__paragraph">
            Nicknamed "Cinderella of Arabic Cinema," Hosny was distinguished
            not only by extraordinary talent but by a rare naturalism that
            made audiences feel she was one of their own. Her collaborations
            with Henri Barakat, Salah Abu Seif, and Youssef Chahine produced
            some of the most enduring works in the Middle Eastern canon.
          </p>

          <div className="bio__stats">
            <div className="bio__stat">
              <span className="bio__stat-number">83+</span>
              <span className="bio__stat-label">Films</span>
            </div>
            <div className="bio__stat">
              <span className="bio__stat-number">40</span>
              <span className="bio__stat-label">Years</span>
            </div>
            <div className="bio__stat">
              <span className="bio__stat-number">12</span>
              <span className="bio__stat-label">Awards</span>
            </div>
          </div>
        </div>

      
        <div className="bio__media">
          <div className="bio__photo bio__photo--main">
            <img
              src="/src/assets/images/bio-main.jpg"
              alt="Soad Hosny black and white close-up"
            />
            <div className="bio__tag">
              <span className="bio__tag-ar">سندريلا السينما</span>
              <span className="bio__tag-en">Cinderella of Cinema</span>
            </div>
          </div>

          <div className="bio__photo bio__photo--small">
            <img
              src="/src/assets/images/bio-small.jpg"
              alt="Soad Hosny smiling portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Biography;
