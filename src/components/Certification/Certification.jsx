import "./Certification.css";
import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

function Certification() {
  const certificates = [
    {
      title: "Full Stack Web Development Internship",
      organization: "Tap Academy",
      description:
        "Completed a Software Development Internship focused on Java Full Stack Development, JDBC, Servlets, JSP and MySQL.",
      link: "https://drive.google.com/file/d/1QzRW5MtgnetRPRP2OkHGWE0n0EWrESgR/view?usp=drivesdk",
    },
    {
      title: "Java Internship",
      organization: "InternzLearn",
      description:
        "Completed Java programming internship with hands-on experience in Core Java and backend development.",
      link: "https://drive.google.com/file/d/1R4plLmG387T7kr6jDVUvmM0o99fDTtf0/view?usp=drivesdk",
    },
    {
      title: "AI for Students: Build Your Own Generative AI Model",
      organization: "NxtWave",
      description:
        "Successfully completed the Generative AI workshop and learned Generative AI fundamentals.",
      link: "https://drive.google.com/file/d/1R9k8Pkg8WrJrqCK9OVY7zs28uJewulg6/view?usp=drivesdk",
    },
  ];

  return (
    <section className="certifications" id="certifications">
      <h2>
        My <span>Certifications</span>
      </h2>

      <div className="certificate-container">
        {certificates.map((certificate, index) => (
          <div className="certificate-card" key={index}>
            <FaCertificate className="certificate-icon" />

            <h3>{certificate.title}</h3>

            <h4>{certificate.organization}</h4>

            <p>{certificate.description}</p>

            <a
              href={certificate.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              View Certificate <FaExternalLinkAlt />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certification;
