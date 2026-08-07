import "./Education.css";

function Education() {
  const education = [
    {
      year: "2022 - 2026",
      degree: "Bachelor of Engineering (B.E)",
      college:
        "Dr. Sri Sri Shivakumara Mahaswamy College of Engineering, Bangalore",
      details: "Computer Science and Engineering | CGPA: 8.6",
    },

    {
      year: "2020 - 2022",
      degree: "Higher Secondary Education",
      college: "VKJ PU College, Siruguppa, Bellary",
      details: "Percentage: 80%",
    },

    {
      year: "2019 - 2020",
      degree: "Secondary Education",
      college: "Rajiv Gandhi Memorial School, Siruguppa",
      details: "Percentage: 76%",
    },
  ];

  return (
    <section className="education" id="education">
      <h2>
        My <span>Education</span>
      </h2>

      <div className="timeline">
        {education.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>

            <div className="education-card">
              <h3>{item.degree}</h3>

              <h4>{item.college}</h4>

              <p>{item.details}</p>

              <span>{item.year}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
