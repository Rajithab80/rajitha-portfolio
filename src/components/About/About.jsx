import "./About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-text">
          <h2>
            About <span>Me</span>
          </h2>

          <p>
            I am a Computer Science and Engineering graduate passionate about
            Java Full Stack Development and building modern, user-friendly web
            applications. I enjoy solving problems, writing clean code, and
            continuously improving my technical skills.
          </p>

          <p>
            I have hands-on experience with Java, JDBC, Servlets, JSP, MySQL,
            HTML, CSS, JavaScript, React, and Git. Through my projects and
            internships, I have gained practical experience in application
            development, database management, and building responsive web
            solutions.
          </p>

          <p>
            My goal is to start my career as a Java Full Stack Developer,
            contribute to real-world software projects, and continuously grow as
            a software engineer.
          </p>
        </div>

        <div className="about-cards">
          <div className="info-card">
            <h3>🎓</h3>
            <h4>Education</h4>
            <p>
              B.E Computer Science Engineering
              <br />
              CGPA: 8.6
            </p>
          </div>

          <div className="info-card">
            <h3>💻</h3>
            <h4>Development</h4>
            <p>
              Java Full Stack
              <br />
              React & Backend
            </p>
          </div>

          <div className="info-card">
            <h3>🚀</h3>
            <h4>Projects</h4>
            <p>
              ML Project
              <br />
              Full Stack Applications
            </p>
          </div>
        </div>
      </div>
      <section className="about" data-aos="fade-right"></section>
    </section>
  );
}

export default About;
