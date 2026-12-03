
import { useState } from 'react';
import { Mail, Send, MessageCircle } from 'lucide-react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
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

    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );

    window.location.href =
      `mailto:runshowhedges@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span>WE WOULD LOVE TO HEAR FROM YOU</span>
          <h1>Contact Us</h1>
          <p>Let's start a conversation.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="small-label">GET IN TOUCH</span>
            <h2>Connect With IMO CHORAL.</h2>

            <p>
              For general enquiries, collaborations,
              performances and other information, reach us
              through our official email.
            </p>

            <div className="contact-detail">
              <Mail />
              <div>
                <h3>Email Address</h3>
                <a href="mailto:runshowhedges@gmail.com">
                  runshowhedges@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <MessageCircle />
              <div>
                <h3>General Enquiries</h3>
                <p>We welcome your questions and messages.</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send Us a Message</h2>

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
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
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your message about?"
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
              />
            </div>

            <button type="submit" className="primary-btn">
              Send Message <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;
