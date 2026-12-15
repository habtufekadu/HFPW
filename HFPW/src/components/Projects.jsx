import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "To-Do List",
      description: "A simple to-do app made with JavaScript.",
    },
    {
      title: "Weather Page",
      description: "A page that shows weather using an API.",
    },
    {
      title: "Portfolio",
      description: "This website you are looking at right now.",
    },
  ];

  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="projects">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
