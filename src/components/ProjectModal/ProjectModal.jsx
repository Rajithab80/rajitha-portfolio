import "./ProjectModal.css";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <img src={project.image} alt={project.title} />

        <h2>{project.title}</h2>

        <p>{project.details}</p>

        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
