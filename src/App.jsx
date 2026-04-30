import { useState } from 'react'
import HeroNavbar from "./components/sections/HeroNavbar";
import About from "./components/sections/About";
import Takeaways from "./components/sections/Takeaways";
import SpeakersAndKeyDiscussion from "./components/sections/SpeakersAndKeyDiscussion";
import Agenda from "./components/sections/Agenda";
import Register from "./components/sections/Register";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import BackToTop from "./components/sections/BackToTop";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <HeroNavbar />
      <About />
      <Takeaways />
      <SpeakersAndKeyDiscussion />
      <Agenda />
      <Register />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  )
}

export default App
