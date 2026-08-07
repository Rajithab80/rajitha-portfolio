import "./Skills.css";

function Skills() {
  const skills = [
    {
      name: "Java",
      level: "85%",
    },
    {
      name: "React.js",
      level: "75%",
    },
    {
      name: "HTML & CSS",
      level: "90%",
    },
    {
      name: "JavaScript",
      level: "75%",
    },
    {
      name: "MySQL",
      level: "80%",
    },
    {
      name: "Spring Boot",
      level: "65%",
    },
    {
      name: "Python",
      level: "70%",
    },
  ];

  const tools = [
    "Git & GitHub",
    "JDBC",
    "Servlets",
    "JSP",
    "Maven",
    "Eclipse",
    "VS Code",
    "REST API",
  ];

  return (
    <section className="skills" id="skills">
      <h2>
        My <span>Skills</span>
      </h2>

      <div className="skills-container">
        <div className="skill-box">
          <h3>Technical Skills</h3>

          {skills.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-title">
                <span>{skill.name}</span>

                <span>{skill.level}</span>
              </div>

              <div className="skill-bar">
                <div
                  className="skill-progress"
                  style={{
                    width: skill.level,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="tool-box">
          <h3>Tools & Technologies</h3>

          <div className="tools">
            {tools.map((tool, index) => (
              <span key={index}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
