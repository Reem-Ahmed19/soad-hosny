import "./Legacy.css";

const COLUMNS = [
  {
    title: "The Cinderella",
    text: "A nickname born from her breakout roles, capturing the warmth and vulnerability that made her instantly beloved.",
  },
  {
    title: "Golden Collaborations",
    text: "Her partnerships with Egypt's greatest directors produced films still studied and celebrated today.",
  },
  {
    title: "Enduring Influence",
    text: "Decades after her passing, her performances continue to shape generations of Arab actresses and filmmakers.",
  },
];

function Legacy() {
  return (
    <section className="legacy">
      <div className="legacy__texture" aria-hidden="true" />

      <div className="legacy__inner">
        <blockquote className="legacy__quote">
          "In every frame she inhabited, Egypt found its own reflection."
        </blockquote>

        <div className="legacy__columns">
          {COLUMNS.map((col) => (
            <div className="legacy__column" key={col.title}>
              <h3 className="legacy__column-title">{col.title}</h3>
              <p className="legacy__column-text">{col.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Legacy;
