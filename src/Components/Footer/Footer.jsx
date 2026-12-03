import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { Mail, ArrowUp } from 'lucide-react';
import logo from '../../assets/logo.jpeg';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">

        <div className="footer-brand">
          <img src={logo} alt="IMO CHORAL logo"/>
          <h2>IMO CITY CHORAL <br/> AND OCHESTRA</h2>
          <p>
            Bringing people together through the beauty
            and power of music.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/music">Our Music</Link>
          <Link to="/events">Events</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/join">Join Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Get in Touch</h3>
          <a href="mailto:runshowhedges@gmail.com">
            <Mail size={17} />
            runshowhedges@gmail.com
          </a>
          <p>We would love to hear from you.</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Stay connected with IMO CITY CHORAL AND OCHESTRA.</p>

          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FaFacebook size={20} /></a>
            <a href="#" aria-label="Instagram"><FaInstagram size={20} /></a>
            <a href="#" aria-label="YouTube"><FaYoutube size={20} /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} IMO CITY CHORAL AND OCHESTRA. All rights reserved.</p>
          <a href="#top" aria-label="Back to top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
