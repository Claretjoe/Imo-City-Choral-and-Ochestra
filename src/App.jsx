
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Components/NavBar/NavBar.jsx'
import Footer from './Components/Footer/Footer.jsx';
import Hero from './Components/Hero/Hero.jsx';

import LandingPage from './Pages/About/LandingPage.jsx';
import About from './Pages/About/About.jsx';
import Music from './Pages/Music/Music.jsx';
import Events from './Pages/Event/Event.jsx';
import Gallery from './Pages/Gallery/Gallery.jsx';
import JoinUs from './Pages/JoinUs/JoinUs.jsx';
import Contact from './Pages/Contact/Contact.jsx';

function App() {
  return (
    <BrowserRouter>
      <div id="top" className="app">
        <Navbar />
      
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/music" element={<Music />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/join" element={<JoinUs />} />
          <Route path="/contact" element={<Contact />} />

        </Routes>
      </div>
         <Footer />
    </BrowserRouter>
  );
}

export default App;
