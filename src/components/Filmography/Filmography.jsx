import "./Filmography.css";

const FILMS = [
  { title: "Hassan & Naima", ar: "حسن ونعيمة", director: "Henri Barakat", year: "1959" },
  { title: "The Open Door", ar: "الباب المفتوح", director: "Henri Barakat", year: "1963" },
  { title: "Cairo 30", ar: "القاهرة 30", director: "Salah Abu Seif", year: "1966" },
  { title: "The Thief and the Dogs", ar: "اللص والكلاب", director: "Kamal El Sheikh", year: "1962" },
  { title: "Return of the Prodigal Son", ar: "عودة الابن الضال", director: "Youssef Chahine", year: "1976" },
  { title: "I Want a Solution", ar: "أريد حلاً", director: "Said Marzouk", year: "1975" },
];

function Filmography() {
  return (
    <section className="film">
      <span className="film__watermark" aria-hidden="true">
        FILM
      </span>

      <div className="film__inner">
        <div className="film__eyebrow" aria-hidden="true">
          <span className="film__eyebrow-line" />
        </div>

        <h2 className="film__heading">
          Selected <span className="film__heading-accent">Works</span>
        </h2>

        <ul className="film__list">
          {FILMS.map((film) => (
            <li className="film__row" key={film.title}>
              <div className="film__row-left">
                <span className="film__title">{film.title}</span>
                <span className="film__title-ar">{film.ar}</span>
              </div>
              <div className="film__row-right">
                <span className="film__director">{film.director}</span>
                <span className="film__year">{film.year}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Filmography;
