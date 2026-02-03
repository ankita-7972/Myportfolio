import "../Style/About.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>

        <p className="about-text">
          Hi, I'm <span>Ankita Kasare</span>, a passionate Full Stack Web
          Developer who loves building modern and responsive web applications.
          I specialize in the MERN stack — MongoDB, Express.js, React, and
          Node.js.
        </p>

        <p className="about-text">
          I enjoy turning ideas into real-world digital solutions and constantly
          learning new technologies to improve my skills. My goal is to create
          user-friendly, high-performance applications that make an impact.
        </p>

        <div className="about-skills">
          <h3>Tech Stack</h3>
          <div className="skills-list">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
            <span>HTML5</span>
            <span>CSS3</span>
            <span>Git</span>
            <span>GitHub</span>
            <span>AWS</span>
            <span>RestAPI</span>
          </div>
        </div>
      </div>
    </section>
  );
}
