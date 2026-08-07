import "./Hero.css";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="hero" data-aos="fade-up">
      <div className="hero-content">
        <p className="greeting">👋 Hello, I'm</p>

        <h1>Rajitha B</h1>

        <TypeAnimation
          sequence={["Java Full Stack Developer", 2000]}
          wrapper="h2"
          speed={50}
          repeat={Infinity}
          className="typing-text"
        />

        <p className="description">
          Computer Science and Engineering graduate passionate about Java Full
          Stack Development. I build scalable, responsive, and user-friendly web
          applications using Java, Spring Boot, React, MySQL, and modern web
          technologies.
        </p>

        <p className="location">📍 Bengaluru, Karnataka, India</p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View Projects <FaArrowRight />
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/rajithab80"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
            href="https://linkedin.com/in/rajithab80"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
        </div>
      </div>

      <div className="profile-container">
        <div className="glass-card">
          <div className="profile-image">
            <img src="./images/profile.jpeg" alt="Rajitha B" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
