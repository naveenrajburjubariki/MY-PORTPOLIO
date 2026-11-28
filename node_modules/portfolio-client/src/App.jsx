import React, { useEffect, useState } from "react";

const profile = {
  name: "Naveen Burju Bariki",
  linkedIn: "https://www.linkedin.com/in/burju-bariki-naveen-",
  github: "https://github.com/naveenrajburjubariki",
};

const projects = [
  {
    number: "01",
    logo: "clean",
    name: "CLEAN",
    kind: "Featured project",
    date: "Oct 2026 — Present",
    description:
      "A full-stack platform designed to support waste management, encourage recycling, and promote environmental responsibility.",
    tags: ["Full-stack", "Recycling", "AI"],
    source: "https://github.com/naveenrajburjubariki/CLEAN",
    demo: "https://clean-0net.onrender.com",
  },
  {
    number: "02",
    logo: "finance",
    name: "Expense Tracker",
    kind: "Personal project",
    date: "Nov 2026",
    description:
      "A personal finance application for tracking income and expenses, managing budgets, and monitoring savings.",
    tags: ["Full-stack", "Personal finance"],
    source: "https://github.com/naveenrajburjubariki",
    demo: "https://expense-tracker-1-zowu.onrender.com/",
  },
  {
    number: "03",
    logo: "health",
    name: "AAROGYA DRISHTI",
    kind: "AI · Healthcare",
    date: "Portfolio project",
    description:
      "An AI-assisted oral health screening platform created to make early healthcare guidance more accessible.",
    tags: ["AI / ML", "Healthcare", "Web application"],
    source: "https://github.com/naveenrajburjubariki",
    demo: "https://aarogya-drishti-frontend-zw6s.onrender.com",
  },
];

const skills = ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "AI & Machine Learning"];

const journeyTabs = {
  academic: {
    label: "Academic",
    eyebrow: "ACADEMIC BACKGROUND",
    title: "B.A. Tourism & Travel Management",
    subtitle: "Government Degree College",
    meta: "JUL 2021 — AUG 2023",
    detail: "Andhra University · 71%",
  },
  skills: {
    label: "Skills",
    eyebrow: "MY TOOLKIT",
    title: "Full-stack development",
    subtitle: "Tools I use to design and build",
    meta: "TECHNICAL SKILLS",
    detail: "HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and AI & Machine Learning.",
  },
  certification: {
    label: "Certification",
    eyebrow: "CERTIFICATION",
    title: "Infosys Certification",
    subtitle: "Infosys · Certificate details can be added here",
    meta: "01 CERTIFICATE",
    detail: "Infosys",
  },
  careerzi: {
    label: "CareerEZI",
    eyebrow: "CAREEREZI",
    title: "Practice makes progress.",
    subtitle: "JavaScript",
    meta: "03",
    detail: "Three JavaScript problems solved and counting.",
  },
  fellowship: {
    label: "Aarohan AI",
    eyebrow: "AI FELLOWSHIP",
    title: "AAROHAN AI Fellowship",
    subtitle: "AI learning & fellowship program",
    meta: "BATCH 2026",
    detail: "Visakhapatnam · 2026",
  },
};

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={diagonal ? "arrow-icon arrow-diagonal" : "arrow-icon"}
    >
      <path d="M3.3 8h9.2M8.2 3.7 12.5 8l-4.3 4.3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectLogo({ type }) {
  const illustrations = {
    clean: (
      <>
        <path d="M20 6.5c-6.2.4-10.1 3.2-10.1 7.2 0 2.4 1.8 4 4.1 4 4.1 0 6-5.3 6-11.2Z" />
        <path d="M8.2 21c1.4-4.9 4.5-8.5 9.2-11" />
        <path d="M6 10.1 4.4 7.3l3.2-.1M18 18.7l1.6 2.8-3.2.1" />
      </>
    ),
    finance: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="2.2" />
        <path d="M4.5 10h15M15.5 14h4.2v3h-4.2a1.5 1.5 0 0 1 0-3Z" />
        <path d="m8 5 4-2 4 2" />
      </>
    ),
    health: (
      <>
        <path d="M12 5.2c-2.1-2-6.5-1.6-7.5 2-.8 2.9.9 5.7 2 8.3 1.2 2.9 1.8 5.3 3.1 5.3 1.5 0 1.3-5.2 2.4-5.2s.9 5.2 2.4 5.2c1.3 0 1.9-2.4 3.1-5.3 1.1-2.6 2.8-5.4 2-8.3-1-3.6-5.4-4-7.5-2Z" />
        <path d="M17.5 4v5M15 6.5h5" />
      </>
    ),
  };

  return (
    <span className={`project-logo project-logo-${type}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {illustrations[type]}
      </svg>
    </span>
  );
}

function SectionHeading({ index, eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span>{index}</span> / {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [journeyTab, setJourneyTab] = useState("skills");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    document.body.classList.toggle("menu-is-open", menuOpen);

    function handleEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.classList.remove("menu-is-open");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormState({ status: "sending", message: "" });

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Your message could not be sent. Please try again.");
      }

      setForm({ name: "", email: "", message: "" });
      setFormState({ status: "success", message: "Thanks for reaching out. Your message is on its way." });
    } catch (error) {
      setFormState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Naveen Burju Bariki, home">
          <span className="wordmark-monogram" aria-hidden="true">N<span>.</span>B</span>
          <span className="wordmark-copy">
            <strong>Naveen Burju Bariki</strong>
            <small>Full-stack developer</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#experience">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="fullscreen-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className={`menu-overlay${menuOpen ? " is-open" : ""}`} id="fullscreen-menu" aria-hidden={!menuOpen}>
        <div className="menu-overlay-backdrop" />
        <nav className="menu-links" aria-label="Expanded navigation">
          {[["01", "About", "#about"], ["02", "Skills", "#skills"], ["03", "Work", "#work"], ["04", "Journey", "#experience"], ["05", "Contact", "#contact"]].map(([number, label, href]) => (
            <a href={href} key={label} onClick={() => setMenuOpen(false)}>
              <span className="menu-link-number">{number}</span>
              <span className="menu-link-label">{label}</span>
              <ArrowIcon diagonal />
            </a>
          ))}
        </nav>
        <div className="menu-overlay-footer">
          <span><span className="status-dot" /> Available for opportunities</span>
          <span>Visakhapatnam, India</span>
        </div>
      </div>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span>PORTFOLIO</span> · FULL-STACK DEVELOPER · INDIA</p>
            <h1>Hi, I’m <span>Naveen.</span><br />I build ideas that matter.</h1>
            <p className="hero-description">
              <strong>Full-stack developer</strong> creating clean, responsive digital experiences
              and exploring how AI can turn everyday problems into meaningful solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">View selected work <ArrowIcon /></a>
              <a className="text-link" href="#contact">Start a conversation <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-meta">
              <span><span className="status-dot" /> Open to graduate and full-time opportunities</span>
              <span>Based in Visakhapatnam, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src="/profile-photo.jpg" alt="Naveen Burju Bariki" loading="eager" decoding="async" />
            </div>
          </div>
          <div className="hero-signature" aria-label="Naveen Burju Bariki, full-stack developer">
            <p>FULL-STACK DEVELOPER <span>·</span> VISAKHAPATNAM, INDIA</p>
            <span>NAVEEN BURJU BARIKI</span>
          </div>
          <div className="hero-side-note">AVAILABLE<br />FOR OPPORTUNITIES</div>
        </section>

        <section className="resume-section" aria-labelledby="resume-heading">
          <div className="resume-card">
            <div className="resume-icon" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path d="M9 4.5h9l6 6V27a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 8 27V6a1.5 1.5 0 0 1 1-1.5Z" />
                <path d="M18 5v6h6M12 17h8M12 21h8M12 25h5" />
              </svg>
            </div>
            <div className="resume-copy">
              <p className="eyebrow"><span>RESUME</span> · PDF</p>
              <h2 id="resume-heading">Experience, skills, and projects—at a glance.</h2>
              <p>A concise overview of my technical background, education, and selected work.</p>
            </div>
            <div className="resume-actions">
              <a className="button button-primary" href="/Burju_Bariki_Naveen_Resume.pdf" target="_blank" rel="noreferrer">
                View resume <ArrowIcon diagonal />
              </a>
              <a className="resume-download" href="/Burju_Bariki_Naveen_Resume.pdf" download="Burju_Bariki_Naveen_Resume.pdf">
                Download PDF <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <div className="stats-strip" aria-label="Career statistics">
          <div className="stat"><strong>03</strong><span>Problems solved</span></div>
          <div className="stat"><strong>01</strong><span>Certification</span></div>
          <div className="stat"><strong>3.6k</strong><span>Career points</span></div>
          <div className="stat"><strong>05<span className="stat-unit">d</span></strong><span>Longest streak</span></div>
          <div className="stat-footnote">Small steps.<br />Meaningful progress.</div>
        </div>

        <section className="content-section about-section" id="about">
          <SectionHeading index="01" eyebrow="ABOUT ME" title={<>Curious mind.<br /><span>Purposeful builder.</span></>} />
          <div className="about-grid">
            <p className="about-lead">I turn thoughtful ideas into simple, useful products — then improve them through every line of code.</p>
            <div className="about-detail">
              <p>
                I’m an aspiring <strong>Full-Stack Developer</strong> with hands-on experience across JavaScript,
                React, Node.js, Express, and MongoDB. I enjoy shaping every part of a product,
                from the interface people see to the systems that power it.
              </p>
              <p>
                I’m especially interested in <strong>AI and Machine Learning</strong>. My work includes
                AAROGYA DRISHTI, a healthcare platform exploring AI-assisted oral health screening,
                and CLEAN, a digital platform focused on recycling and environmental responsibility.
              </p>
              <a className="text-link" href={profile.linkedIn} target="_blank" rel="noreferrer">Explore my profile <ArrowIcon diagonal /></a>
            </div>
          </div>
          <div className="skill-band" id="skills">
            <div className="skill-band-label"><span className="eyebrow">MY TOOLKIT</span><span>Tools I use to design and build</span></div>
            <div className="skill-list">{skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
          </div>
        </section>

        <section className="content-section work-section" id="work">
          <SectionHeading index="02" eyebrow="SELECTED PROJECTS" title="Designed to make a difference." note="A selection of projects focused on practical challenges across sustainability, personal finance, and healthcare." />
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-heading">
                    <div>
                      <div className="project-meta"><span>{project.kind}</span><span>{project.date}</span></div>
                      <h3>{project.name}</h3>
                    </div>
                    <ProjectLogo type={project.logo} />
                  </div>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-links">
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}
                  <a href={project.source} target="_blank" rel="noreferrer">Source code <ArrowIcon diagonal /></a>
                </div>
              </article>
            ))}
          </div>
          <a className="all-projects-link" href={profile.github} target="_blank" rel="noreferrer">More on GitHub <ArrowIcon diagonal /></a>
        </section>

        <section className="content-section journey-section" id="experience">
          <SectionHeading index="03" eyebrow="MY JOURNEY" title="Always learning. Always building." />
          <div className="journey-tabs">
            <div className="journey-tab-list" role="tablist" aria-label="Professional journey categories">
              {Object.entries(journeyTabs).map(([key, tab]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={journeyTab === key}
                  className={journeyTab === key ? "is-active" : ""}
                  onClick={() => setJourneyTab(key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <article className="journey-detail-card" role="tabpanel" key={journeyTab}>
              <div className="journey-detail-index">{String(Object.keys(journeyTabs).indexOf(journeyTab) + 1).padStart(2, "0")}</div>
              <div className="journey-detail-copy">
                <p className="eyebrow">{journeyTabs[journeyTab].eyebrow}</p>
                <span className="timeline-date">{journeyTabs[journeyTab].meta}</span>
                <h3>{journeyTabs[journeyTab].title}</h3>
                <p className="journey-detail-subtitle">{journeyTabs[journeyTab].subtitle}</p>
                <p className="journey-detail-description">{journeyTabs[journeyTab].detail}</p>
              </div>
              {journeyTab === "skills" && (
                <div className="journey-skill-list">
                  {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                </div>
              )}
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <p className="eyebrow"><span>04</span> / GET IN TOUCH</p>
            <h2>Let’s build<br />something meaningful.</h2>
            <p>I’m open to full-time roles, internships, collaborations, and conversations about ideas with the potential to create impact.</p>
            <a className="contact-email" href="#contact-form">Share your idea <ArrowIcon diagonal /></a>
            <div className="social-links">
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>
              <a href={profile.linkedIn} target="_blank" rel="noreferrer">Website <ArrowIcon diagonal /></a>
            </div>
          </div>
          <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Your name</label>
            <input id="name" name="name" autoComplete="name" placeholder="How should I call you?" required maxLength={100} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
            <label htmlFor="message">A little about it</label>
            <textarea id="message" name="message" placeholder="Tell me what’s on your mind..." rows="3" required maxLength={3000} value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
            <button className="button button-primary submit-button" type="submit" disabled={formState.status === "sending"}>
              {formState.status === "sending" ? "Sending..." : "Send a message"} <ArrowIcon />
            </button>
            {formState.message && <p className={`form-feedback ${formState.status}`} role="status">{formState.message}</p>}
          </form>
        </section>
      </main>

      <footer className="footer">
        <a className="wordmark" href="#home" aria-label="Naveen Burju Bariki, home">
          <span className="wordmark-monogram" aria-hidden="true">N<span>.</span>B</span>
          <span className="wordmark-copy">
            <strong>Naveen Burju Bariki</strong>
            <small>Full-stack developer</small>
          </span>
        </a>
        <p>Designed with intention. Built by {profile.name.split(" ")[0]}.</p>
        <span>© {new Date().getFullYear()} · VISAKHAPATNAM, IN</span>
      </footer>
    </div>
  );
}

export default App;
