import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Loader from "./components/Loader/Loader";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";
import Background from "./components/Background/Background";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import TechStack from "./components/TechStack/TechStack";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Certification from "./components/Certification/Certification";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ThemeToggle />
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Projects />
      <Education />
      <Certification />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
