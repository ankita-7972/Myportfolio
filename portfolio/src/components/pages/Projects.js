import "../Style/Projects.css";
import ProjectCard from "../ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "E-commerce Website",
      desc: "Full MERN shopping app with cart, authentication, and payments.",
      tech: "React, Node.js, MongoDB",
      github: "#",
      demo: "#",
    },
    {
      title: "Student Management System",
      desc: "Manage student data using React frontend and Node.js REST API.",
      tech: "MERN Stack",
      github: "https://github.com/ankita-7972/MainProject",
      demo: "#",
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built with React and modern UI design.",
      tech: "React, CSS",
      github: "#",
      demo: "#",
    },
  ];

  return (
    <section className="projects">
      <h2 className="projects-title">My Projects</h2>

      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} project={p} />
        ))}
      </div>
    </section>
  );
}
