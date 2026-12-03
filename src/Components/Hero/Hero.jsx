
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import choir from "../../assets/Group.jpeg";
import './Hero.css';

function Hero() {
  return (
    <section
      className="home-hero"
      style={{ backgroundImage: `url(${choir})` }}
    >
      <div className="hero-overlay">
        <div className="container hero-content">

          <span className="hero-label">
            WELCOME TO IMO CHORAL
          </span>

          <h1>
            The Harmony of Voices.
            <br />
            <span>The Beauty of Music.</span>
          </h1>

          <p>
            A non-denominational musical ensemble bringing
            people together through the power of singing.
          </p>

          <div className="hero-buttons">

            <Link to="/music" className="primary-btn">
              Discover Our Music
              <ArrowRight size={17} />
            </Link>

            <Link to="/join" className="hero-outline-btn">
              Join Our Choir
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
