import "./Projects.css";
import projects from "../../data/Projects";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>
        Featured <span>Projects</span>
      </h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            {/* Project Image */}
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            {/* Project Content */}
            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              {/* Technologies */}
              <div className="tech-tags">
                {project.technologies.map((tech, i) => (
                  <span key={i}>{tech}</span>
                ))}
              </div>

              {/* Buttons */}
              <div className="project-buttons">
                {/* GitHub Button */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub /> GitHub
                  </a>
                )}

                {/* Demo Button */}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaExternalLinkAlt /> Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
