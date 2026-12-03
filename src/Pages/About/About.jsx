import culture from "../../assets/Acting1.jpeg";
import { Music, Users, Heart, Award } from 'lucide-react';
import './About.css';

function About() {
  return (
    <main className="about-page">
      <section className="page-banner">
        <div className="container">
          <span>GET TO KNOW US</span>
          <h1>About IMO CHORAL</h1>
          <p>A community united by the beauty of music.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div>
            <span className="small-label">OUR IDENTITY</span>
            <h2>Bringing People Together Through Singing.</h2>

            <p>
              IMO CHORAL is a non-denominational musical ensemble
              that brings people together for the purpose of singing.
            </p>

            <p>
              We embrace classical, gospel and contemporary music,
              creating a space where different voices and musical
              expressions come together.
            </p>

            <p>
              Our identity is built around music, unity,
              creativity and shared passion.
            </p>
          </div>

          <img src={culture} alt="IMO CHORAL choir photograph" />
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="section-heading">
            <span>WHAT DEFINES US</span>
            <h2>Our Core Values</h2>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <Music />
              <h3>Musical Excellence</h3>
              <p>We value the beauty, discipline and expression of music.</p>
            </div>

            <div className="value-card">
              <Users />
              <h3>Unity</h3>
              <p>We bring different people and voices together.</p>
            </div>

            <div className="value-card">
              <Heart />
              <h3>Passion</h3>
              <p>We share a genuine passion for singing and music.</p>
            </div>

            <div className="value-card">
              <Award />
              <h3>Commitment</h3>
              <p>We value dedication and continuous improvement.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
