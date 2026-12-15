import "./Projects.css";

function Projects() {
  const projects = [
    {
      title: "GitReminder",
      description:
        "A simple reference tool that helps developers quickly find, search, filter, and copy Git commands. I built it to make working with Git easier, especially for beginners.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/habtufekadu/GitReminder",
      demo: "https://habtufekadu.github.io/GitReminder",
    },
    {
      title: "HabitTracker",
      description:
        "A simple web application for building and tracking daily habits. Users can add habits, mark them as completed, monitor their streaks, and save their progress using browser storage.",
      technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
      github: "https://github.com/habtufekadu/HabitTracker",
      demo: "https://habtufekadu.github.io/HabitTracker",
    },
  ];

  return (
    <section id="projects" className="section">
      <h1 className="section-title">My Projects</h1>

      <p className="projects-intro">
        Here are some of the projects I've built while learning, experimenting
        with technologies, and trying to solve everyday problems.
      </p>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className="project-number">Project 0{index + 1}</div>

            <h2>{project.title}</h2>

            <p className="project-description">{project.description}</p>

            <div className="project-technologies">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="project-links">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span>↗</span>
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo <span>↗</span>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
