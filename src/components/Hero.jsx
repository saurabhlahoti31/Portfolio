import './Hero.css';

export function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <h3 className="hero-subtitle">Hello, World! I am</h3>
        <h1 className="hero-title">Creative Developer</h1>
        <p className="hero-description">
          I build sleek, responsive, and highly aesthetic web applications.
          Passionate about cutting-edge web technologies and modern design.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">View My Work</a>
          <a href="#contact" className="btn btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="glowing-orb orb-1"></div>
        <div className="glowing-orb orb-2"></div>
        <div className="glass-panel profile-card">
          <div className="profile-placeholder">
            {/* Generate or replace with an actual image later */}
            Code. Design. Build.
          </div>
        </div>
      </div>
    </section>
  );
}
