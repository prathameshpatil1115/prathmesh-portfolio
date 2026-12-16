import React, { useState } from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCode,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiX,
} from "react-icons/fi";
import "./style.css";

const projects = [
  {
    number: "01",
    title: "Digital Dairy Farm Management",
    category: "Management software",
    description:
      "A project exploring digital workflows for day-to-day dairy farm management.",
    icon: "DF",
  },
  {
    number: "02",
    title: "CTQuick Billing Software",
    category: "Business software",
    description:
      "A billing software project focused on making everyday billing workflows more organized.",
    icon: "QB",
  },
  {
    number: "03",
    title: "Smart Attendance Management",
    category: "Productivity",
    description:
      "A project concept for bringing a smarter, more streamlined approach to attendance management.",
    icon: "AM",
  },
  {
    number: "04",
    title: "Smart College ERP",
    category: "Education technology",
    description:
      "A college ERP project exploring how digital tools can support academic workflows.",
    icon: "ERP",
  },
];

const skills = [
  "Java",
  "Spring",
  "Spring Boot",
  "Frontend development",
  "Flutter",
  "Android development",
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="navigation page-width" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            <span className="brand-mark">P</span>
            <span>Prathmesh Patil</span>
          </a>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <div className={`nav-links${menuOpen ? " nav-links-open" : ""}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Freelance software developer</p>
            <h1>
              Building useful
              <br />
              software, <span>with purpose.</span>
            </h1>
            <p className="hero-description">
              Hey, I&apos;m Prathmesh — a freelance software developer and
              B.Tech student who enjoys turning ideas into practical digital
              experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <FiArrowDownRight aria-hidden="true" />
              </a>
              <a className="text-link" href="#contact">Get in touch</a>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Java · Spring Boot · Flutter · Frontend</span>
            </div>
          </div>
          <aside className="hero-card" aria-label="Developer introduction">
            <div className="hero-card-top">
              <span className="card-overline">A LITTLE ABOUT ME</span>
              <FiCode aria-hidden="true" />
            </div>
            <div className="monogram" aria-hidden="true">PP</div>
            <p className="hero-card-title">Software Developer</p>
            <p className="hero-card-copy">
              Freelancing for a year, learning every day, and building one
              thoughtful solution at a time.
            </p>
            <div className="hero-card-bottom">
              <span>B.Tech student</span>
              <span>1 year freelancing</span>
            </div>
            <span className="card-decoration" aria-hidden="true" />
          </aside>
        </section>

        <section className="intro-section section-pad" id="about">
          <div className="page-width intro-grid">
            <div>
              <p className="eyebrow section-label">01 / ABOUT ME</p>
              <h2>Curious by nature.<br /><span>Developer by choice.</span></h2>
            </div>
            <div className="intro-copy">
              <p>
                I&apos;m Prathmesh, a B.Tech student and freelance software
                developer with a year of experience working on digital
                solutions. I enjoy learning how products work from end to end
                — from backend logic to clean, intuitive interfaces.
              </p>
              <p>
                My experience includes a three-month Android development
                internship at Veracity Software in Pune. I&apos;m currently
                growing my skills across Java, Spring Boot, frontend
                technologies, and Flutter.
              </p>
            </div>
          </div>
        </section>

        <section className="projects-section section-pad" id="projects">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow section-label">02 / SELECTED WORK</p>
                <h2>Projects with a <span>purpose.</span></h2>
              </div>
              <p className="section-aside">A selection of ideas I&apos;ve worked on.</p>
            </div>
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-card-head">
                    <span className="project-number">{project.number}</span>
                    <span className="project-icon" aria-hidden="true">{project.icon}</span>
                  </div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <span className="project-arrow" aria-hidden="true">
                    <FiArrowUpRight />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills-section section-pad">
          <div className="page-width skills-grid">
            <div>
              <p className="eyebrow section-label">03 / TOOLKIT</p>
              <h2>Tools I use to<br /><span>make things work.</span></h2>
              <p className="skills-copy">
                Always learning, always adding new tools to the toolbox.
              </p>
            </div>
            <div className="skill-list" aria-label="Technical skills">
              {skills.map((skill) => (
                <span className="skill-pill" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="page-width">
            <p className="eyebrow section-label">04 / EXPERIENCE</p>
            <h2>A little of my <span>journey.</span></h2>
            <div className="timeline">
              <article className="timeline-item">
                <span className="timeline-marker" aria-hidden="true" />
                <div className="timeline-date">3 MONTHS</div>
                <div>
                  <h3>Android Development Intern</h3>
                  <p className="timeline-company">Veracity Software · Pune</p>
                  <p className="timeline-description">
                    Gained hands-on experience in Android development as part
                    of a software team.
                  </p>
                </div>
              </article>
              <article className="timeline-item">
                <span className="timeline-marker" aria-hidden="true" />
                <div className="timeline-date">1 YEAR</div>
                <div>
                  <h3>Freelance Software Developer</h3>
                  <p className="timeline-company">Independent</p>
                  <p className="timeline-description">
                    Working with clients to shape ideas into practical
                    software solutions while continuing my B.Tech studies.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="page-width contact-panel">
            <div>
              <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
              <h2>Let&apos;s make something<br /><span>meaningful.</span></h2>
              <p className="contact-copy">
                Open to freelance projects, collaborations, and good
                conversations about software.
              </p>
            </div>
            <div className="contact-links">
              <a href="mailto:your.email@example.com">
                <FiMail aria-hidden="true" /> Email <span className="placeholder-note">placeholder</span>
                <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
              </a>
              <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
                <FiGithub aria-hidden="true" /> GitHub <span className="placeholder-note">placeholder</span>
                <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
              </a>
              <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
                <FiLinkedin aria-hidden="true" /> LinkedIn <span className="placeholder-note">placeholder</span>
                <FiArrowUpRight className="contact-arrow" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-content">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">P</span>
            <span>Prathmesh Patil</span>
          </a>
          <p>Designed and built with care.</p>
          <a className="back-to-top" href="#home">Back to top ↑</a>
          <span className="copyright">© {new Date().getFullYear()} Prathmesh Patil</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
