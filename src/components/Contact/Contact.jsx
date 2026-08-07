import "./Contact.css";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaFileDownload,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>
        Contact <span>Me</span>
      </h2>

      <div className="contact-container">
        {/* Left Side */}

        <div className="contact-info">
          <h3>Let's Connect 🚀</h3>

          <p>
            I am a Computer Science Engineering student passionate about Java
            Full Stack Development. I'm currently looking for internships and
            full-time opportunities.
          </p>

          <div className="info">
            <FaEnvelope />
            <span>rajithareddyb645@gmail.com</span>
          </div>

          <div className="info">
            <FaPhoneAlt />
            <span>+91 7795088645</span>
          </div>

          <div className="info">
            <FaMapMarkerAlt />
            <span>Bengaluru, Karnataka, India</span>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/rajithareddyb"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/rajithareddyb"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>

          <a href="./resume.pdf" className="resume-btn" download>
            <FaFileDownload />
            Download Resume
          </a>
        </div>

        {/* Right Side */}

        <form className="contact-form">
          <input type="text" placeholder="Rajitha B" />

          <input type="email" placeholder="Email" />

          <input type="text" placeholder="Subject" />

          <textarea rows="6" placeholder="Write your message..."></textarea>

          <button type="submit">
            <FaPaperPlane />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
