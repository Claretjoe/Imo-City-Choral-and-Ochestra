
import { useState } from 'react';
import { Send, Users } from 'lucide-react';
import './JoinUs.css';

function JoinUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    voice: '',
    experience: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Application form interface is ready. Online submission will be enabled when the backend is connected.');
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span>BECOME PART OF OUR COMMUNITY</span>
          <h1>Join <br/> IMO CITY CHORAL AND OCHESTRAL</h1>
          <p>We welcome people who share a passion for singing.</p>
        </div>
      </section>

      <section className="section">
        <div className="container join-grid">

          <div className="join-intro">
            <Users size={42} />

            <h2>Your Voice Belongs Here.</h2>

            <p>
              Are you passionate about singing? Do you enjoy
              classical, gospel or contemporary music?
            </p>

            <p>
              We invite interested individuals to express their
              interest in becoming part of IMO CHORAL.
            </p>

            <div className="join-note">
              <strong>Application process</strong>
              <p>
                Submitting an application does not automatically
                make you a member. Applications will be reviewed
                and membership will be confirmed by the choir's
                administrators.
              </p>
            </div>
          </div>

          <form className="join-form" onSubmit={handleSubmit}>
            <h2>Membership Interest Form</h2>
            <p>Complete the details below to express your interest.</p>

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label>Preferred Voice Section</label>
              <select
                name="voice"
                value={formData.voice}
                onChange={handleChange}
                required
              >
                <option value="">Select your voice section</option>
                <option value="Soprano">Soprano</option>
                <option value="Alto">Alto</option>
                <option value="Tenor">Tenor</option>
                <option value="Bass">Bass</option>
                <option value="Not Sure">I'm not sure</option>
              </select>
            </div>

            <div className="form-group">
              <label>Previous Singing Experience</label>
              <select
                name="experience"
                value={formData.experience}
                onChange={handleChange}
              >
                <option value="">Select an option</option>
                <option value="Beginner">Beginner</option>
                <option value="Some Experience">Some experience</option>
                <option value="Experienced">Experienced</option>
              </select>
            </div>

            <div className="form-group">
              <label>Additional Information</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us a little about yourself..."
                rows="4"
              />
            </div>

            <button type="submit" className="primary-btn">
              Submit Interest <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default JoinUs;
