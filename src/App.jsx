import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Internships from "./components/Internships";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Achievements from "./components/Achievements";
import ScrollProgress from "./components/ScrollProgress";
function App() {
  return (
    <>
    <ScrollProgress />
      <Navbar />
      

      <Hero />

      <About />

      <Education />

      <Skills />

      <Projects />

      <Internships/>

      <Certifications />
      <Achievements/>

      <Contact />
<BackToTop />
      <Footer />
    </>
  );
}

export default App;