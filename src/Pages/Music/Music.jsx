
import { Music2, Heart, Mic2 } from 'lucide-react';
import './Music.css';

const musicTypes = [
  {
    icon: Music2,
    title: 'Classical Music',
    description:
      'Explore the richness, structure and expressive beauty of classical choral music.',
  },
  {
    icon: Heart,
    title: 'Gospel Music',
    description:
      'Experience uplifting musical expressions through gospel and inspirational songs.',
  },
  {
    icon: Mic2,
    title: 'Contemporary Music',
    description:
      'Enjoy modern musical expressions and contemporary choral arrangements.',
  },
];

function Music() {
  return (
    <main>
      <section className="page-banner">
        <div className="container">
          <span>OUR REPERTOIRE</span>
          <h1>The Music We Share</h1>
          <p>Different styles. One passion for music.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span>OUR MUSICAL IDENTITY</span>
            <h2>Music Without Boundaries</h2>
            <p>
              Our repertoire embraces different musical traditions
              and expressions.
            </p>
          </div>

          <div className="music-cards">
            {musicTypes.map((item) => {
              const Icon = item.icon;

              return (
                <div className="music-card" key={item.title}>
                  <div className="music-icon">
                    <Icon size={35} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Music;
