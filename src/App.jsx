
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Certificates from "./components/Certificates";
import "./App.css";

function App() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  const skills = [
    { name: "Python", category: "Programming", symbol: "Py" },
    { name: "Java", category: "Programming", symbol: "Ja" },
    { name: "JavaScript", category: "Programming", symbol: "JS" },
    { name: "React", category: "Frontend", symbol: "Re" },
    { name: "HTML", category: "Frontend", symbol: "HT" },
    { name: "CSS", category: "Frontend", symbol: "CS" },
    { name: "Node.js", category: "Backend", symbol: "No" },
    { name: "MySQL", category: "Database", symbol: "My" },
    { name: "Git", category: "Tools", symbol: "Gi" },
    { name: "GitHub", category: "Tools", symbol: "Gh" },
    { name: "Artificial Intelligence", category: "AI & ML", symbol: "AI" },
    { name: "Machine Learning", category: "AI & ML", symbol: "ML" },
  ];

  const projects = [
    {
      number: "01",
      title: "EduPath AI",
      category: "AI · Education · Full Stack",
      description:
        "An AI-powered coding education platform with learning dashboards, coding practice, assessments, and AI tutor support.",
      tech: ["React", "AI", "Web Development"],
      symbol: "EP",
    },
    {
      number: "02",
      title: "AI Agriculture Assistance",
      category: "AI · Agriculture",
      description:
        "An application concept for AI-assisted crop disease identification, weather information, and agricultural support.",
      tech: ["AI", "Python", "Application Development"],
      symbol: "AG",
    },
    {
      number: "03",
      title: "Daily Expense Tracker",
      category: "Web Development · Finance",
      description:
        "A budget management application to record expenses, manage daily budgets, and review spending reports.",
      tech: ["Web Development", "Database"],
      symbol: "EX",
    },
    {
      number: "04",
      title: "My Scheme Application",
      category: "Web Development · Government Services",
      description:
        "A government schemes finder prototype with a responsive interface and search functionality.",
      tech: ["HTML", "CSS", "JavaScript"],
      symbol: "MS",
    },
  ];

  const sendEmail = async (e) => {
    e.preventDefault();

    setSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_og9nzwn",
        "template_rouv0vi",
        formRef.current,
        "i9A7C6Xq5xNtkLZOv"
      );

      setStatus("Message sent successfully! Thank you for contacting me.");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">

      {/* BACKGROUND DECORATION */}
      <div className="background-effects" aria-hidden="true">
        <div className="ambient-orb orb-one"></div>
        <div className="ambient-orb orb-two"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* NAVIGATION */}
      <header className="site-header">
        <nav className="nav-shell">
          <a href="#home" className="brand" onClick={closeMenu}>
            AJAY<span>.DEV</span>
            <i></i>
          </a>

          <div className="desktop-nav">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-cta">
            Let's Talk <span>↗</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </nav>

        <div className={`mobile-nav ${menuOpen ? "mobile-nav-open" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
            >
              {link.name}
              <span>↗</span>
            </a>
          ))}
        </div>
      </header>

      <main>

        {/* HERO SECTION */}
        <section id="home" className="hero-section section-shell">
          <div className="hero-grid">

            <div className="hero-content">
              <div className="hero-intro">
                <span className="status-dot"></span>
                HELLO, I'M AJAY KUMAR
              </div>

              <h1 className="hero-title">
                Building ideas
                <br />
                into <span className="gradient-text">digital</span>
                <br />
                experiences.
              </h1>

              <h2 className="hero-role">
                AI & ML Student <span>|</span> Developer <span>|</span> Tech Enthusiast
              </h2>

              <p className="hero-description">
                I am a B.Tech student specializing in Artificial Intelligence
                and Machine Learning. I enjoy building creative web applications,
                exploring AI technologies, and developing useful digital solutions.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-button">
                  Explore My Work <span>↗</span>
                </a>

                <a
                  href="/my%20certificates/Ajay_Kumar_Bandi_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-button"
                >
                  View Resume <span>↓</span>
                </a>
              </div>

              <div className="hero-socials">
                <span>FIND ME ON</span>
                <a
                  href="https://github.com/ajaykumar-bandi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/ajay-kumar-bandi-3b1255379/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="portrait-backdrop"></div>

              <div className="portrait-frame">
                <img
                  src="/profile.jpg"
                  alt="Ajay Kumar - AI and ML student and developer"
                  className="profile-image"
                />
              </div>

              <div className="portrait-label">
                <span className="status-dot"></span>
                <div>
                  <strong>Ajay Kumar</strong>
                  <small>Developer & Learner</small>
                </div>
              </div>

              <div className="floating-tag tag-top">
                <span>AI</span> Artificial Intelligence
              </div>

              <div className="floating-tag tag-bottom">
                <span>DEV</span> Web Development
              </div>

              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
            </div>

          </div>

          <a href="#about" className="scroll-indicator">
            <span></span> SCROLL TO EXPLORE
          </a>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="content-section section-shell">
          <div className="section-heading">
            <span className="section-kicker">01 / GET TO KNOW ME</span>
            <h2>About <span>Me.</span></h2>
            <p>A little introduction about who I am and what I enjoy building.</p>
          </div>

          <div className="about-layout">
            <div className="about-main glass-panel">
              <span className="about-symbol">"</span>
              <h3>Curious mind. Creative thinking. Continuous learning.</h3>

              <p>
                I am a B.Tech student at Malla Reddy University, specializing
                in Artificial Intelligence and Machine Learning. I have an
                interest in software development, frontend development,
                programming, and AI-powered applications.
              </p>

              <p>
                I enjoy learning new technologies, working with teams,
                participating in hackathons, and transforming ideas into
                practical projects.
              </p>
            </div>

            <div className="about-details">
              <div className="detail-card glass-panel">
                <span className="detail-icon">01</span>
                <div>
                  <small>EDUCATION</small>
                  <h3>B.Tech</h3>
                  <p>Malla Reddy University</p>
                </div>
              </div>

              <div className="detail-card glass-panel">
                <span className="detail-icon">02</span>
                <div>
                  <small>SPECIALIZATION</small>
                  <h3>AI & Machine Learning</h3>
                  <p>Artificial Intelligence</p>
                </div>
              </div>

              <div className="detail-card glass-panel">
                <span className="detail-icon">03</span>
                <div>
                  <small>INTERESTS</small>
                  <h3>Building & Exploring</h3>
                  <p>Software · AI · Web Technologies</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="content-section skills-section">
          <div className="section-shell">
            <div className="section-heading">
              <span className="section-kicker">02 / WHAT I WORK WITH</span>
              <h2>My <span>Skills.</span></h2>
              <p>Technologies and tools I use to turn ideas into reality.</p>
            </div>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <div className="skill-symbol">{skill.symbol}</div>
                  <div className="skill-info">
                    <h3>{skill.name}</h3>
                    <span>{skill.category}</span>
                  </div>
                  <span className="skill-arrow">↗</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="content-section section-shell">
          <div className="section-heading">
            <span className="section-kicker">03 / SELECTED WORK</span>
            <h2>Featured <span>Projects.</span></h2>
            <p>A collection of ideas and applications I have worked on.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-symbol">{project.symbol}</span>
                </div>

                <div className="project-body">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="project-footer">
                  <div className="project-tags">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <span className="project-decoration">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CERTIFICATES SECTION */}
        <section id="certificates" className="content-section certificates-section">
          <div className="section-shell">
            <div className="section-heading">
              <span className="section-kicker">04 / LEARNING & GROWTH</span>
              <h2>My <span>Certificates.</span></h2>
              <p>Learning, building, and growing with every achievement.</p>
            </div>

            <div className="certificate-wrapper">
              <Certificates />
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="content-section section-shell">
          <div className="section-heading">
            <span className="section-kicker">05 / LET'S CONNECT</span>
            <h2>Let's Work <span>Together.</span></h2>
            <p>Have a project idea or an opportunity? I'd love to hear from you.</p>
          </div>

          <div className="contact-layout">

            <div className="contact-info">
              <div className="contact-message glass-panel">
                <span className="contact-big-icon">✳</span>
                <h3>Have something in mind?</h3>
                <p>
                  Whether it's a project, collaboration, internship opportunity,
                  or simply a conversation about technology, feel free to reach out.
                </p>
              </div>

              <a
                href="mailto:bandiajaykumar551@gmail.com"
                className="contact-link"
              >
                <span className="contact-link-icon">@</span>
                <span>
                  <small>EMAIL ME</small>
                  <strong>bandiajaykumar551@gmail.com</strong>
                </span>
                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://github.com/ajaykumar-bandi"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-link-icon">GH</span>
                <span>
                  <small>GITHUB</small>
                  <strong>Explore my repositories</strong>
                </span>
                <span className="contact-arrow">↗</span>
              </a>

              <a
                href="https://www.linkedin.com/in/ajay-kumar-bandi-3b1255379/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                <span className="contact-link-icon">IN</span>
                <span>
                  <small>LINKEDIN</small>
                  <strong>Connect professionally</strong>
                </span>
                <span className="contact-arrow">↗</span>
              </a>
            </div>

            <form
              ref={formRef}
              onSubmit={sendEmail}
              className="contact-form glass-panel"
            >
              <div className="form-heading">
                <h3>Send a Message</h3>
                <p>I'll get back to you as soon as possible.</p>
              </div>

              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
              />

              <label htmlFor="contact-email">Your Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                autoComplete="email"
                required
              />

              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your idea..."
                rows="5"
                required
              />

              <button
                type="submit"
                disabled={sending}
                className="primary-button submit-button"
              >
                {sending ? "Sending Message..." : "Send Message"}
                {!sending && <span>↗</span>}
              </button>

              {status && (
                <p role="status" aria-live="polite" className="form-status">
                  {status}
                </p>
              )}
            </form>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="section-shell footer-content">
          <a href="#home" className="brand">
            AJAY<span>.DEV</span>
          </a>

          <p>Designed with purpose. Built with passion.</p>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} Ajay Kumar. All Rights Reserved.
            </span>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
