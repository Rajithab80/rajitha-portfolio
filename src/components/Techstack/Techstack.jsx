import "./TechStack.css";

import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaCode,
  FaServer,
} from "react-icons/fa";

import { SiSpringboot, SiMysql, SiMongodb, SiEclipseide } from "react-icons/si";

function TechStack() {
  const categories = [
    {
      title: "Frontend",
      items: [
        {
          name: "HTML5",
          icon: <FaHtml5 />,
        },
        {
          name: "CSS3",
          icon: <FaCss3Alt />,
        },
        {
          name: "JavaScript",
          icon: <FaJs />,
        },
        {
          name: "React",
          icon: <FaReact />,
        },
      ],
    },

    {
      title: "Backend",
      items: [
        {
          name: "Java",
          icon: <FaJava />,
        },
        {
          name: "Spring Boot",
          icon: <SiSpringboot />,
        },
        {
          name: "JDBC",
          icon: "☕",
        },
        {
          name: "Servlets",
          icon: "⚙️",
        },
      ],
    },

    {
      title: "Database",
      items: [
        {
          name: "MySQL",
          icon: <SiMysql />,
        },
        {
          name: "MongoDB",
          icon: <SiMongodb />,
        },
      ],
    },

    {
      title: "Tools",
      items: [
        {
          name: "Git",
          icon: <FaGitAlt />,
        },
        {
          name: "GitHub",
          icon: <FaGithub />,
        },
        {
          name: "VS Code",
          icon: <FaCode />,
        },
        {
          name: "Eclipse IDE",
          icon: <SiEclipseide />,
        },
        {
          name: "Apache Tomcat",
          icon: <FaServer />,
        },
      ],
    },
  ];

  return (
    <section className="techstack" id="techstack">
      <h2>
        My <span>Tech Stack</span>
      </h2>

      <div className="tech-container">
        {categories.map((category, index) => (
          <div className="tech-card" key={index}>
            <h3>{category.title}</h3>

            <div className="tech-items">
              {category.items.map((item, i) => (
                <div className="tech-item" key={i}>
                  <div className="tech-icon">{item.icon}</div>
                  <p>{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;
