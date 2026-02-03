import "../Style/Home.css";

export default function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h1 className="fade-in">
          Hi, I'm <span>Ankita Kasare</span> 👋
        </h1>

        <h2 className="slide-up">Full Stack Web Developer</h2>

        <p className="fade-in-delay">
          I build modern, responsive web applications using the MERN stack.
          I love turning ideas into real-world digital experiences.
        </p>

        <div className="buttons">
          <a href="/resume.pdf" download className="btn primary">
            Download Resume
          </a>
          <a href="/projects" className="btn secondary">
            View Projects
          </a>
        </div>
      </div>
    </section>
  );
}
