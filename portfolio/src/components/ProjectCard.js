import "./Style/ProjectCard.css";

export default function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.desc}</p>
      <span className="tech">{project.tech}</span>

      <div className="project-buttons">
  <a href={project.github} target="_blank" rel="noreferrer">
    GitHub
  </a>
</div>
    </div>
  );
}
