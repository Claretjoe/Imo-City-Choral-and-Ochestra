import Home from '../Home/Home'
import About from './About'
import Music from '../Music/Music'
import Events from '../Event/Event'
import Gallery from '../Gallery/Gallery'
import JoinUs from '../JoinUs/JoinUs'
import Contact from '../Contact/Contact'
import Hero from '../../Components/Hero/Hero'

const LandingPage = () => {
  return (
    <div>
        <Hero/>
        <Home/>
       <About />
       <Music />
        {/* <Events />
        <Gallery />
        <JoinUs /> */}
        {/* <Contact /> */}
    </div>
  )
}

export default LandingPage
