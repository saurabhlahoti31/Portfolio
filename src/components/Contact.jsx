import './Contact.css';

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      
      <div className="contact-container glass-panel">
        <div className="contact-info">
          <h3>Let's build something awesome together!</h3>
          <p>
            Currently open for new opportunities. Whether you have a question, a project proposal, 
            or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-details">
            <div className="contact-item">
              <span className="icon">📧</span>
              <a href="mailto:hello@example.com">hello@example.com</a>
            </div>
            <div className="contact-item">
              <span className="icon">📍</span>
              <span>Available Worldwide</span>
            </div>
          </div>
          
          <div className="social-links">
            <a href="#" className="social-btn">GitHub</a>
            <a href="#" className="social-btn">LinkedIn</a>
            <a href="#" className="social-btn">Twitter</a>
          </div>
        </div>
        
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="john@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Your message here..." required></textarea>
          </div>
          <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
        </form>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} My Portfolio. Built with React & Vanilla CSS.</p>
      </footer>
    </section>
  );
}
