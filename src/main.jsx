import React, { useState } from "react";
import { createRoot } from "react-dom/client";
// Replace the Github import from lucide-react with:
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import {
  ArrowUpRight,
  ArrowRight,
  Download,
  // Github,
  // Linkedin,
  Mail,
  MapPin,
  Menu,
  X,
  BarChart3,
  Database,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Globe,
  Users,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";
import "./style.css";

const skills = [
  {
    icon: BarChart3,
    title: "Statistics & Data",
    description: "Turning raw information into meaningful insights.",
    skills: ["Python", "R", "SPSS", "Stata", "Statistical Modeling"],
  },
  {
    icon: Database,
    title: "Data & Research",
    description: "Collecting, cleaning, validating and analyzing data.",
    skills: [
      "Survey Methodology",
      "Data Quality",
      "Data Visualization",
      "MySQL",
    ],
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Building responsive and useful digital experiences.",
    skills: ["React", "JavaScript", "Node.js", "Express", "Tailwind CSS"],
  },
];

const experiences = [
  {
    number: "01",
    date: "2022 — 2023",
    duration: "6 Months",
    title: "Data Collector / Enumerator",
    company: "Ethiopian Statistics Service",
    description:
      "Contributed to statistical field research through household surveys, data collection, verification and quality control.",
    responsibilities: [
      "Agricultural sample surveys",
      "Manpower and labour force surveys",
      "Socio-economic household surveys",
      "Digital data collection and validation",
      "Confidentiality and ethical data management",
    ],
  },
  {
    number: "02",
    date: "2021 — Present",
    duration: "Independent Projects",
    title: "Full-Stack Web Developer",
    company: "Independent / Academic Projects",
    description:
      "Developing full-stack applications and learning to solve practical problems through web technologies.",
    responsibilities: [
      "React responsive frontend development",
      "Node.js and Express REST APIs",
      "MongoDB, Mongoose and MySQL",
      "API testing with Postman",
      "Git and GitHub version control",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "Student Management System",
    description:
      "A management platform concept for students, attendance, payments, roles, progress and certificates.",
    stack: ["React", "Node.js", "MongoDB"],
    icon: GraduationCap,
  },
  {
    number: "02",
    category: "EDUCATIONAL TECHNOLOGY",
    title: "Learning Content Platform",
    description:
      "A content-focused platform concept supporting learning resources, multimedia links and multilingual content.",
    stack: ["React Native", "JavaScript", "Mobile UI"],
    icon: Globe,
  },
  {
    number: "03",
    category: "DATA & RESEARCH",
    title: "Survey Data Workflow",
    description:
      "A portfolio area focused on survey data collection, validation, statistical analysis and reporting.",
    stack: ["Python", "Statistics", "Data Quality"],
    icon: BarChart3,
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Expertise", "#expertise"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
  ];

  return (
    <header className="navbar">
      <div className="container nav-container">
        <a href="#home" className="logo">
          <span className="logo-symbol">O</span>
          <span className="logo-text">
            OSMAN WUDU
            <small>DATA · RESEARCH · TECHNOLOGY</small>
          </span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-cta">
          Let's talk <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-layout">
        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot"></span>
            OPEN TO OPPORTUNITIES
          </div>

          <p className="hero-kicker">STATISTICS · DATA · DEVELOPMENT</p>

          <h1>
            I turn data
            <br />
            into <span>insight.</span>
            <br />
            And ideas into
            <br />
            <span>solutions.</span>
          </h1>

          <p className="hero-description">
            I'm Osman Wudu Kassa — a Statistics graduate, researcher
            and full-stack developer passionate about using data and
            technology to create meaningful impact.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button button-primary">
              Explore my work <ArrowRight size={17} />
            </a>

            <a
              href="/Osman_Wudu_Kassa_CV.pdf"
              download
              className="button button-outline"
            >
              Download CV <Download size={17} />
            </a>
          </div>

          <div className="hero-contact">
            <MapPin size={15} />
            Addis Ababa, Ethiopia
            <span className="separator">/</span>
            <span>Available for opportunities</span>
          </div>
        </div>

        <div className="hero-profile">
          <div className="profile-background"></div>

          <div className="profile-card">
            <div className="profile-top">
              <span>PROFILE / 2026</span>
              <span className="profile-status">
                <span></span> ACTIVE
              </span>
            </div>

            <div className="profile-avatar">
              <span>OWK</span>
              <div className="avatar-decoration"></div>
            </div>

            <h2>Osman Wudu Kassa</h2>
            <p>Statistics · Research · Full-Stack Development</p>

            <div className="profile-divider"></div>

            <div className="profile-metrics">
              <div>
                <strong>3.88</strong>
                <small>CGPA</small>
              </div>
              <div>
                <strong>2021</strong>
                <small>GRADUATED</small>
              </div>
              <div>
                <strong>3</strong>
                <small>LANGUAGES</small>
              </div>
            </div>

            <div className="profile-bottom">
              <span>ETHIOPIA</span>
              <span>DATA & DIGITAL</span>
            </div>
          </div>

          <div className="floating-badge badge-statistics">
            <div className="badge-icon">
              <BarChart3 size={18} />
            </div>
            <div>
              <strong>Data Analytics</strong>
              <small>Evidence-based thinking</small>
            </div>
          </div>

          <div className="floating-badge badge-developer">
            <div className="badge-icon">
              <Code2 size={18} />
            </div>
            <div>
              <strong>Full-Stack Developer</strong>
              <small>MERN Technologies</small>
            </div>
          </div>
        </div>
      </div>

      <div className="container hero-bottom">
        <div className="scroll-indicator">
          <ChevronDown size={17} />
          SCROLL TO DISCOVER
        </div>

        <div className="hero-socials">
          <a href="https://github.com/ousmanwudu" target="_blank" rel="noreferrer">
            <FaGithub size={17} />
          </a>

          <a
            href="https://linkedin.com/in/ohwamo"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin size={17} />
          </a>

          <a href="mailto:osmanwudu@gmail.com">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">01 / ABOUT ME</span>
          <h2>
            Analytical mind.
            <br />
            <span>Practical impact.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-intro">
            <p className="about-lead">
              My background is in statistics, but my curiosity extends
              beyond numbers.
            </p>

            <p>
              I have hands-on experience in field data collection,
              survey research and quality assurance. I also develop
              web applications and explore how digital technology
              can simplify everyday processes.
            </p>

            <p>
              I am interested in economic development, international
              trade, regional integration, and initiatives that support
              young people and inclusive growth across Africa.
            </p>

            <a href="#contact" className="text-link">
              Let's connect <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="about-facts">
            <div className="fact-card">
              <span className="fact-number">01</span>
              <div>
                <h3>Academic Foundation</h3>
                <p>
                  BSc Statistics, Debark University.
                  Graduated with a 3.88 GPA.
                </p>
              </div>
            </div>

            <div className="fact-card">
              <span className="fact-number">02</span>
              <div>
                <h3>Field Experience</h3>
                <p>
                  Practical survey work in agriculture, labour,
                  and socio-economic research.
                </p>
              </div>
            </div>

            <div className="fact-card">
              <span className="fact-number">03</span>
              <div>
                <h3>Technology</h3>
                <p>
                  Full-stack development with modern JavaScript
                  and database technologies.
                </p>
              </div>
            </div>

            <div className="fact-card">
              <span className="fact-number">04</span>
              <div>
                <h3>People & Leadership</h3>
                <p>
                  Peacebuilding, youth engagement, collaboration
                  and community-focused initiatives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section expertise" id="expertise">
      <div className="container">
        <div className="section-heading section-heading-flex">
          <div>
            <span className="section-tag">02 / EXPERTISE</span>
            <h2>
              What I <span>bring.</span>
            </h2>
          </div>

          <p>
            A multidisciplinary toolkit for understanding problems,
            working with information, and building solutions.
          </p>
        </div>

        <div className="skill-grid">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <article className="skill-card" key={skill.title}>
                <div className="skill-card-header">
                  <span className="skill-icon">
                    <Icon size={22} />
                  </span>

                  <span className="skill-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{skill.title}</h3>
                <p>{skill.description}</p>

                <div className="skill-tags">
                  {skill.skills.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">03 / EXPERIENCE</span>
          <h2>
            My professional
            <br />
            <span>journey.</span>
          </h2>
        </div>

        <div className="experience-list">
          {experiences.map((job) => (
            <article className="experience-card" key={job.number}>
              <div className="experience-number">{job.number}</div>

              <div className="experience-main">
                <div className="experience-meta">
                  {job.date} <span>·</span> {job.duration}
                </div>

                <h3>{job.title}</h3>
                <h4>{job.company}</h4>

                <p className="experience-description">
                  {job.description}
                </p>

                <div className="responsibility-list">
                  {job.responsibilities.map((item) => (
                    <div key={item}>
                      <CheckCircle2 size={15} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="experience-icon">
                {job.number === "01" ? (
                  <BriefcaseBusiness size={22} />
                ) : (
                  <Code2 size={22} />
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-heading section-heading-flex">
          <div>
            <span className="section-tag">04 / PROJECTS</span>
            <h2>
              Ideas in
              <br />
              <span>progress.</span>
            </h2>
          </div>

          <p>
            Areas where I apply technology, research and analytical
            thinking. Project descriptions below represent portfolio
            directions and should be updated with published demos.
          </p>
        </div>

        <div className="project-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article className="project-card" key={project.number}>
                <div className="project-visual">
                  <div className="project-visual-grid"></div>
                  <div className="project-visual-icon">
                    <Icon size={34} />
                  </div>
                  <span>{project.number}</span>
                </div>

                <div className="project-body">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education">
      <div className="container education-card">
        <div className="education-icon">
          <GraduationCap size={28} />
        </div>

        <div className="education-info">
          <span className="section-tag">EDUCATION</span>
          <h3>Bachelor of Science in Statistics</h3>
          <p>Debark University · Ethiopia</p>
          <span className="education-year">Graduated · 2021 G.C.</span>
        </div>

        <div className="education-score">
          <strong>3.88</strong>
          <span>CGPA / 4.00</span>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="section leadership" id="leadership">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">05 / LEADERSHIP</span>
          <h2>
            Growing through
            <br />
            <span>community.</span>
          </h2>
        </div>

        <div className="leadership-grid">
          <article className="leadership-card">
            <div className="leadership-icon">
              <Users size={22} />
            </div>

            <span>2020 — 2021</span>
            <h3>Vice President</h3>
            <h4>University Peace Forum</h4>

            <p>
              Led student peacebuilding initiatives, organized dialogue
              sessions, and promoted peaceful coexistence, conflict
              resolution and youth engagement.
            </p>
          </article>

          <article className="leadership-card">
            <div className="leadership-icon">
              <Globe size={22} />
            </div>

            <span>AUGUST 2020</span>
            <h3>Certificate of Recognition</h3>
            <h4>Indigenous Reconciliation Writing Competition</h4>

            <p>
              Recognized for research and analytical writing on
              indigenous community reconciliation processes in Ethiopia.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-container">
        <div className="contact-left">
          <span className="section-tag">06 / CONTACT</span>

          <h2>
            Let's make
            <br />
            something <span>meaningful.</span>
          </h2>

          <p>
            Interested in working together, discussing research,
            technology or an opportunity? My inbox is open.
          </p>

          <a
            href="mailto:osmanwudu@gmail.com"
            className="button button-primary contact-button"
          >
            Send me an email <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="contact-right">
          <a href="mailto:osmanwudu@gmail.com" className="contact-item">
            <span className="contact-item-icon">
              <Mail size={20} />
            </span>

            <div>
              <small>EMAIL</small>
              <strong>osmanwudu@gmail.com</strong>
            </div>

            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://linkedin.com/in/ohwamo"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="contact-item-icon">
              <FaLinkedin size={20} />
            </span>

            <div>
              <small>LINKEDIN</small>
              <strong>Connect professionally</strong>
            </div>

            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/ousmanwudu"
            target="_blank"
            rel="noreferrer"
            className="contact-item"
          >
            <span className="contact-item-icon">
              <FaGithub size={20} />
            </span>

            <div>
              <small>GITHUB</small>
              <strong>Explore my code</strong>
            </div>

            <ArrowUpRight size={17} />
          </a>

          <div className="contact-item contact-location">
            <span className="contact-item-icon">
              <MapPin size={20} />
            </span>

            <div>
              <small>LOCATION</small>
              <strong>Addis Ababa, Ethiopia</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <a href="#home" className="logo">
          <span className="logo-symbol">O</span>
          <span className="logo-text">
            OSMAN WUDU
            <small>DATA · RESEARCH · TECHNOLOGY</small>
          </span>
        </a>

        {/* <p>Designed with purpose. Built with curiosity.</p> */}

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Education />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);