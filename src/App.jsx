import { useState } from "react";
import "./App.css";

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"];

const projects = [
  {
    number: "01",
    category: "UI/UX DESIGN · FIGMA",
    title: "Fintech Mobile Wallet App",
    description:
      "A mobile wallet redesign focused on clear navigation and everyday financial tasks, including transfers, adding money, transaction history, and card management.",
    tags: ["Figma", "Mobile UI", "Prototyping"],
    figma:
      "https://www.figma.com/proto/Cv6jG5fgOhOkc15WJ1l9Bk/Fintech-Mobile-Wallet-App?node-id=0-1&t=dlybEflKniiF7wLM-1",
    github:
      "https://github.com/nazemitariq-gif/Datheon_UI-UX_Design_Internship/tree/main/Task-1-Fintech-Mobile-Wallet",
    visual: "wallet-visual",
    preview: "/images/projects/fintech-wallet-home.webp",
  },
  {
    number: "02",
    category: "UI/UX DESIGN · DESIGN SYSTEM",
    title: "Design System & Component Library",
    description:
      "A reusable design system with color and typography foundations, buttons, form fields, cards, navigation elements, and mobile screen previews.",
    tags: ["Figma", "Design System", "Components"],
    figma:
      "https://www.figma.com/design/8oB4HE2pGhDlbS83mSq9cB/Design-System---component-Library?node-id=1-3&t=3fiADDfrp6mNhAql-1",
    github:
      "https://github.com/nazemitariq-gif/Datheon_UI-UX_Design_Internship/tree/main/Task-2-Design-System",
    visual: "system-visual",
    preview: "/images/projects/design-system-components.webp",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building the interfaces people use.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"],
  },
  {
    title: "Backend & Databases",
    description: "Learning how applications work behind the scenes.",
    skills: ["Node.js", "Express.js", "MongoDB", "SQL"],
  },
  {
    title: "Programming",
    description: "Core programming and problem-solving.",
    skills: ["C++", "Python"],
  },
  {
    title: "Design & Tools",
    description: "Designing, prototyping, and managing projects.",
    skills: ["Figma", "Git", "GitHub", "VS Code"],
  },
];

const certificates = [
  {
    title: "Introduction to DevOps",
    issuer: "IBM · Coursera",
    date: "December 10, 2026",
    file: "/certificates/ibm-introduction-to-devops.pdf",
    verify: "https://coursera.org/verify/4I0SBF5DW9VO",
  },
  {
    title: "Excel and Copilot Fundamentals",
    issuer: "Microsoft · Coursera",
    date: "December 13, 2026",
    file: "/certificates/microsoft-excel-copilot-fundamentals.pdf",
    verify: "https://coursera.org/verify/DZOIIV7V1XUO",
  },
  {
    title: "Project Initiation: Starting a Successful Project",
    issuer: "Google · Coursera",
    date: "December 13, 2026",
    file: "/certificates/google-project-initiation.pdf",
    verify: "https://coursera.org/verify/TCC17WC3UCJ5",
  },
  {
    title: "Foundations of Project Management",
    issuer: "Google · Coursera",
    date: "December 9, 2026",
    file: "/certificates/google-foundations-project-management.pdf",
    verify: "https://coursera.org/verify/CCCNZZVZHEDU",
  },
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan · Coursera",
    date: "December 19, 2026",
    file: "/certificates/michigan-programming-for-everybody-python.pdf",
    verify: "https://coursera.org/verify/P4FYYAWM13WP",
  },
  {
    title: "Database Design and Basic SQL in PostgreSQL",
    issuer: "University of Michigan · Coursera",
    date: "December 19, 2026",
    file: "/certificates/michigan-database-design-basic-sql-postgresql.pdf",
    verify: "https://coursera.org/verify/MO9NB9ILSFE6",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "December 6, 2026",
    file: "/certificates/cisco-introduction-to-cybersecurity.pdf",
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    date: "December 5, 2026",
    file: "/certificates/cisco-python-essentials-1.pdf",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu} aria-label="Tariq Nazimi home">
          TN<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </nav>

        <a className="nav-button" href="#contact">
          Let&apos;s Talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <p className="eyebrow"><span className="status-dot" />WELCOME TO MY PORTFOLIO</p>
            <h1>
              Hi, I&apos;m <span>Tariq Ahmad Nazimi.</span>
              <br />
              Computer Science Student
            </h1>
            <p className="hero-description">
              I&apos;m a Computer Science student interested in frontend development,
              UI/UX design, and building useful digital experiences. I enjoy
              learning new technologies and turning ideas into practical projects.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">Explore My Work <span aria-hidden="true">↗</span></a>
              <a href="#contact" className="secondary-button">Contact Me</a>
            </div>

            <div className="social-links">
              <a href="https://github.com/nazemitariq-gif" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/tariq-ahmad-nazimi-8b5bb333a/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            </div>
          </div>

          <div className="hero-card" aria-label="Personal introduction card">
            <div className="hero-card-topline"><span>PERSONAL PORTFOLIO</span><span className="card-sparkle">✳</span></div>
            <img
              className="profile-photo"
              src="/images/profile-photo.jpeg"
              alt="Professional portrait of Tariq Ahmad Nazimi"
            />
            <p className="card-label">COMPUTER SCIENCE</p>
            <h2>Learning. Designing. Building.</h2>
            <p className="card-description">Focused on development, design, and continuous improvement.</p>
            <div className="card-bottom"><span>Afghanistan</span><span className="green-dot" /></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>
          <div className="about-content">
            <div><h3>A computer science student with an interest in building useful digital products.</h3></div>
            <div className="about-copy">
              <p>
                I am pursuing a Bachelor&apos;s degree in Computer Science at the
                International Islamic University Islamabad (IIUI), from the F23 batch.
              </p>
              <p>
                My interests include web development, user interface and user
                experience design, databases, and software development. I am
                developing my technical and creative skills through coursework,
                practical projects, and internship experience.
              </p>
              <p>
                My goal is to grow as a software developer and contribute to
                meaningful technology projects.
              </p>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>Skills & <span>Technologies</span></h2>
            <p className="section-description">Tools and technologies I have studied and used in my learning and projects.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <span className="skill-index">{String(skillGroups.indexOf(group) + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-tags">
                  {group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-description">A selection of UI/UX design work completed as part of my Datheon internship.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.visual}`}>
                  <img
                    className="project-preview-image"
                    src={project.preview}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                  />
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-info">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  <div className="project-links">
                    <a href={project.figma} target="_blank" rel="noreferrer">View Figma <span aria-hidden="true">↗</span></a>
                    <a href={project.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="github-card">
            <div>
              <p className="eyebrow">MORE OF MY WORK</p>
              <h3>Explore my GitHub repositories</h3>
              <p>Visit my GitHub profile to see my code and project work.</p>
            </div>
            <a href="https://github.com/nazemitariq-gif" target="_blank" rel="noreferrer" className="primary-button">Visit GitHub ↗</a>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading">
            <p className="eyebrow">PRACTICAL EXPERIENCE</p>
            <h2>Experience & <span>Learning</span></h2>
          </div>
          <article className="experience-card">
            <div className="experience-date"><span>2026</span><span>REMOTE</span></div>
            <div className="experience-content">
              <p className="experience-type">INTERNSHIP</p>
              <h3>UI/UX Design & Prototyping Intern</h3>
              <p className="company">Datheon</p>
              <p>
                Worked on a Fintech Mobile Wallet App Redesign and a Design
                System & Component Library using Figma. The work included
                mobile interface design, reusable components, design foundations,
                and interactive prototyping.
              </p>
              <span className="experience-tag">Two project tasks submitted</span>
            </div>
          </article>
        </section>

        <section className="section education-section" id="education">
          <div className="section-heading">
            <p className="eyebrow">ACADEMIC BACKGROUND</p>
            <h2>Education & <span>Training</span></h2>
          </div>
          <div className="education-grid">
            <article className="education-card">
              <span className="education-kicker">UNIVERSITY EDUCATION</span>
              <h3>Bachelor of Science in Computer Science</h3>
              <p>International Islamic University Islamabad (IIUI)</p>
              <span className="education-meta">F23 Batch · In progress</span>
            </article>
            <article className="education-card">
              <span className="education-kicker">PROFESSIONAL TRAINING</span>
              <h3>MERN Stack Development Training</h3>
              <p>Six Sense Technologies · Three-month training program</p>
              <span className="education-meta">July 1 – September 30, 2026</span>
              <a className="certificate-link" href="/certificates/six-sense-mern-stack-training.pdf" target="_blank" rel="noreferrer">View training certificate ↗</a>
            </article>
          </div>
        </section>

        <section className="section certifications-section" id="certifications">
          <div className="section-heading">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>Courses & <span>Certifications</span></h2>
            <p className="section-description">Selected courses completed through Coursera and Cisco Networking Academy. Open a certificate to view the original document.</p>
          </div>
          <div className="certificates-grid">
            {certificates.map((certificate) => (
              <article className="certificate-item" key={certificate.file}>
                <div className="certificate-item-top">
                  <span className="certificate-mark">CERT</span>
                  <span className="certificate-date">{certificate.date}</span>
                </div>
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
                <div className="certificate-actions">
                  <a href={certificate.file} target="_blank" rel="noreferrer">View certificate ↗</a>
                  {certificate.verify && <a href={certificate.verify} target="_blank" rel="noreferrer">Verify ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2>Let&apos;s Connect<span>.</span></h2>
            <p className="section-description">
              I&apos;m open to learning opportunities, collaboration, and connecting
              with people working in technology and design.
            </p>
            <div className="contact-links">
              <a className="contact-card" href="https://www.linkedin.com/in/tariq-ahmad-nazimi-8b5bb333a/" target="_blank" rel="noreferrer">
                <span>LINKEDIN</span><strong>Connect with me ↗</strong>
              </a>
              <a className="contact-card" href="https://github.com/nazemitariq-gif" target="_blank" rel="noreferrer">
                <span>GITHUB</span><strong>Explore my work ↗</strong>
              </a>
              <a className="contact-card" href="mailto:nazemitariq@gmail.com">
                <span>EMAIL</span>
                <strong>Send me an email ↗</strong>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">TN<span>.</span></a>
        <p>Designed & built by Tariq Ahmad Nazimi</p>
        <p>© {new Date().getFullYear()} All rights reserved.</p>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
