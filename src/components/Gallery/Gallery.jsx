import "./Gallery.css";

function Gallery() {
  return (
    <section className="gallery">
      <div className="gallery__inner">
        <div className="gallery__eyebrow" aria-hidden="true">
          <span className="gallery__eyebrow-line" />
          <span className="gallery__eyebrow-text">Gallery</span>
        </div>

        <div className="gallery__grid">
          <div className="gallery__item gallery__item--a">
            <img src="/src/assets/images/gallery-1.jpg" alt="Soad Hosny in a red hat" />
          </div>
          <div className="gallery__item gallery__item--b">
            <img src="/src/assets/images/gallery-2.jpg" alt="Soad Hosny on a terrace" />
          </div>
          <div className="gallery__item gallery__item--c">
            <img src="/src/assets/images/gallery-3.jpg" alt="Soad Hosny black and white portrait" />
          </div>
          <div className="gallery__item gallery__item--d">
            <img src="/src/assets/images/gallery-4.jpg" alt="Soad Hosny in a red top" />
          </div>
          <div className="gallery__item gallery__item--e">
            <span className="gallery__number">83</span>
          </div>
          <div className="gallery__item gallery__item--f">
            <img src="/src/assets/images/gallery-5.jpg" alt="Soad Hosny smiling portrait" />
          </div>
          <div className="gallery__item gallery__item--g">
            <img src="/src/assets/images/gallery-6.jpg" alt="Soad Hosny in a polka dot dress" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
