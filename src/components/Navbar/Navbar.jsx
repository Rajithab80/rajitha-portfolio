import "./Navbar.css";
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="logo">
        Rajitha<span> B</span>
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li>
          <a
            className={active === "hero" ? "active" : ""}
            href="#hero"
            onClick={closeMenu}
          >
            Home
          </a>
        </li>

        <li>
          <a
            className={active === "about" ? "active" : ""}
            href="#about"
            onClick={closeMenu}
          >
            About
          </a>
        </li>

        <li>
          <a
            className={active === "skills" ? "active" : ""}
            href="#skills"
            onClick={closeMenu}
          >
            Skills
          </a>
        </li>

        <li>
          <a
            className={active === "techstack" ? "active" : ""}
            href="#techstack"
            onClick={closeMenu}
          >
            Tech Stack
          </a>
        </li>

        <li>
          <a
            className={active === "projects" ? "active" : ""}
            href="#projects"
            onClick={closeMenu}
          >
            Projects
          </a>
        </li>

        <li>
          <a
            className={active === "education" ? "active" : ""}
            href="#education"
            onClick={closeMenu}
          >
            Education
          </a>
        </li>

        <li>
          <a
            className={active === "certifications" ? "active" : ""}
            href="#certifications"
            onClick={closeMenu}
          >
            Certificates
          </a>
        </li>

        <li>
          <a
            className={active === "contact" ? "active" : ""}
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </li>
      </ul>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>
    </nav>
  );
}

export default Navbar;
