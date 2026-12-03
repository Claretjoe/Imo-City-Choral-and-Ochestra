
import { CalendarDays, Music2 } from 'lucide-react';
import './Event.css';

function Events() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span>WHAT'S HAPPENING</span>
          <h1>Events & Performances</h1>
          <p>Stay connected with the musical journey of IMO CHORAL.</p>
        </div>
      </section>

      <section className="section">
        <div className="container events-container">
          <div className="section-heading">
            <span>OUR ACTIVITIES</span>
            <h2>Upcoming Events</h2>
            <p>
              Discover upcoming performances, concerts and
              special musical engagements.
            </p>
          </div>

          <div className="empty-events">
            <div className="empty-event-icon">
              <CalendarDays size={38} />
            </div>

            <h3>Upcoming events will be announced here.</h3>

            <p>
              Please check back for updates about our performances
              and other activities.
            </p>

            <a href="mailto:runshowhedges@gmail.com" className="primary-btn">
              Make an Enquiry
            </a>
          </div>
        </div>
      </section>

      <section className="events-note">
        <Music2 size={30} />
        <h2>Every Performance Tells a Story.</h2>
        <p>Stay connected and be part of our musical journey.</p>
      </section>
    </main>
  );
}

export default Events;
