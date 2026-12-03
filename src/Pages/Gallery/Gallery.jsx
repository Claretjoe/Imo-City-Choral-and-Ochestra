import Display from '../../assets/Acting1.jpeg';
import './Gallery.css';

function Gallery() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span>OUR MOMENTS</span>
          <h1>Photo Gallery</h1>
          <p>A glimpse into the people and moments behind the music.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span>MEMORIES & EXPERIENCES</span>
            <h2>Life at IMO CHORAL</h2>
            <p>Celebrating our shared passion for music.</p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-item">
              <img src={Display} alt="IMO Choral Hero" />
              <div className="gallery-caption">
                <h3>IMO CHORAL</h3>
                <p>Our musical family</p>
              </div>
            </div>
          </div>

          <p className="gallery-message">
            More moments and photographs will be added to this gallery.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Gallery;
