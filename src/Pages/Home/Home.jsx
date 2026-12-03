import { Link } from 'react-router-dom';
import {
  Music2,
  Users,
  Mic2,
  ArrowRight,
  Heart
} from 'lucide-react';

// import Hero from '../../assets/Group.jpeg';
// import Image from '../../assets/Group.jpeg';
import Display from "../../assets/Acting1.jpeg"

import './Home.css';

function Home() {
  return (
    <main>

      {/* MUSIC CATEGORIES */}
      <section className="music-strip">
        <div className="container music-strip-content">

          <div>
            <Music2 />
            <span>Classical Music</span>
          </div>

          <div>
            <Heart />
            <span>Gospel Music</span>
          </div>

          <div>
            <Mic2 />
            <span>Contemporary Music</span>
          </div>

          <div>
            <Users />
            <span>A Choir for Everyone</span>
          </div>

        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section home-about">
        <div className="container home-about-grid">

          <div className="home-about-text">
            <span className="small-label">WHO WE ARE</span>

            <h2>More Than Music. A Community of Voices.</h2>

            <p>
              IMO CHORAL is a non-denominational musical ensemble
              that brings people together for the purpose of singing.
              Through music, we celebrate unity, creativity and
              the beauty of different voices coming together.
            </p>

            <Link to="/about" className="primary-btn">
              Discover Our Story <ArrowRight size={17} />
            </Link>
          </div>

          <div className="home-about-image">
            <img src={Display} alt="IMO CHORAL members" />
          </div>

        </div>
      </section>

      {/* JOIN SECTION */}
      <section className="home-join">
        <div className="container home-join-content">
          <span>BE PART OF SOMETHING BEAUTIFUL</span>

          <h2>Your Voice Has a Place Here.</h2>

          <p>
            Are you passionate about singing? Discover the
            experience of making music with IMO CHORAL.
          </p>

          <Link to="/join" className="white-btn">
            Become a Member <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="home-contact section">
        <div className="container">
          <h2>Let's Connect Through Music.</h2>

          <p>
            For enquiries, collaborations and other information,
            we would love to hear from you.
          </p>

          <Link to="/contact" className="outline-btn">
            Contact IMO CHORAL
          </Link>
        </div>
      </section>

    </main>
  );
}

export default Home;