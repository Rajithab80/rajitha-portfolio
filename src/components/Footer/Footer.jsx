import "./Footer.css";
import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <h2>Rajitha B</h2>

      <p>
        Java Full Stack Developer | Passionate about building responsive and
        modern web applications.
      </p>

      <div className="footer-social">
        <a
          href="https://github.com/rajithab80"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/rajithab80"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>
      </div>

      <button className="top-btn" onClick={scrollTop}>
        <FaArrowUp />
      </button>

      <p className="copyright">© 2026 Rajitha B. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
