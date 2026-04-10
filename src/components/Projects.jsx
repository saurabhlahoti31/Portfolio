import './Projects.css';

export function Projects() {
  const projects = [
    {
      title: "Neon Dashboard",
      description: "A dark-themed analytics dashboard with real-time data visualization and smooth animations.",
      tags: ["React", "Chart.js", "CSS Modules"],
      link: "#"
    },
    {
      title: "E-Commerce Store",
      description: "A modern storefront featuring product filtering, a shopping cart, and a seamless checkout experience.",
      tags: ["Next.js", "Stripe", "Tailwind"],
      link: "#"
    },
    {
      title: "Social Connect App",
      description: "A social media platform allowing users to post updates, comment, and connect with peers.",
      tags: ["React", "Node.js", "MongoDB"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass-panel">
            <div className="project-image-placeholder">
              <span>{project.title.charAt(0)}</span>
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <a href={project.link} className="project-link">View Project &rarr;</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
