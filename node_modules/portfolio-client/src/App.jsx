import React, { useState } from "react";

const profile = {
  name: "Naveen Burju Bariki",
  linkedIn: "https://www.linkedin.com/in/burju-bariki-naveen-",
  github: "https://github.com/naveenrajburjubariki",
};

const projects = [
  {
    number: "01",
    name: "CLEAN",
    kind: "Featured · Solo project",
    date: "Oct 2026 — Present",
    description:
      "A smart platform for waste management, recycling, and keeping our environment clean.",
    tags: ["Frontend", "Backend", "AI"],
    source: "https://github.com/naveenrajburjubariki/CLEAN",
    demo: "https://clean-0net.onrender.com",
  },
  {
    number: "02",
    name: "Expense Tracker",
    kind: "Solo project",
    date: "Nov 2026",
    description:
      "An application to manage daily expenses, income, budgets, and savings.",
    tags: ["Frontend", "Backend"],
    source: "https://github.com/naveenrajburjubariki",
    demo: "https://expense-tracker-1-zowu.onrender.com/",
  },
  {
    number: "03",
    name: "AAROGYA DRISHTI",
    kind: "AI · Healthcare",
    date: "Project",
    description:
      "An AI-assisted oral health screening and healthcare support platform built to make early guidance more accessible.",
    tags: ["AI / ML", "Healthcare", "Web app"],
    source: "https://github.com/naveenrajburjubariki",
    demo: "https://aarogya-drishti-frontend-zw6s.onrender.com",
  },
];

const skills = ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "AI & Machine Learning"];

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
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState({ status: "idle", message: "" });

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
        <a className="wordmark" href="#home" aria-label="Naveen home">NB<span>.</span></a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#experience">Journey</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability" href="#contact"><span className="status-dot" /> Open to opportunities</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow hero-label"><span>HELLO, WORLD</span> · VISAKHAPATNAM, IN</p>
            <h1>Building for<br />a <span>better</span> tomorrow.</h1>
            <p className="hero-description">
              I’m <strong>{profile.name}</strong> — an aspiring full-stack developer
              exploring the intersection of thoughtful web experiences and artificial intelligence.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="text-link" href="#contact">Let’s connect <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-meta">
              <span><span className="status-dot" /> Available for full-time roles</span>
              <span>English · Telugu · Odia</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <img src="/profile-photo.jpg" alt="Naveen Burju Bariki" />
              <div className="portrait-caption">
                <span className="portrait-status"><span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES</span>
                <span className="portrait-name">Naveen Burju Bariki</span>
              </div>
            </div>
            <div className="visual-note visual-note-top">BASED IN<br /><strong>VISAKHAPATNAM, IN</strong></div>
            <div className="visual-note visual-note-bottom"><span>01</span> / THE DEVELOPER</div>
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
          <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Developer by choice.</span></>} />
          <div className="about-grid">
            <p className="about-lead">I like turning ideas into useful things — and learning something new every time I do.</p>
            <div className="about-detail">
              <p>
                I’m a passionate aspiring Full Stack Developer with a growing interest in AI,
                Machine Learning, and Web Development. I work with JavaScript across the stack,
                from responsive interfaces to backend services and databases.
              </p>
              <p>
                My projects include <strong>AAROGYA DRISHTI</strong>, an AI-assisted oral health
                screening and healthcare support platform. I enjoy solving real-world problems,
                collaborating with others, and building technology that makes a difference.
              </p>
              <a className="text-link" href={profile.linkedIn} target="_blank" rel="noreferrer">More about me <ArrowIcon diagonal /></a>
            </div>
          </div>
          <div className="skill-band">
            <div className="skill-band-label"><span className="eyebrow">MY TOOLKIT</span><span>Things I’m learning & building with</span></div>
            <div className="skill-list">{skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
          </div>
        </section>

        <section className="content-section work-section" id="work">
          <SectionHeading index="02" eyebrow="SELECTED WORK" title="Made with purpose." note="A few things I’ve been building — each one a chance to learn, experiment, and make something useful." />
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-meta"><span>{project.kind}</span><span>{project.date}</span></div>
                  <h3>{project.name}</h3>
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
          <SectionHeading index="03" eyebrow="THE JOURNEY SO FAR" title="Learning is the work." />
          <div className="journey-grid">
            <div className="journey-column">
              <p className="eyebrow journey-label">EDUCATION</p>
              <article className="timeline-card">
                <span className="timeline-date">JUL 2021 — AUG 2023</span>
                <h3>B.A. Tourism &amp; Travel Management</h3>
                <p>Government Degree College</p>
                <div className="timeline-foot"><span>Andhra University</span><span>71%</span></div>
              </article>
              <article className="timeline-card fellowship-card">
                <span className="timeline-date">BATCH 2026</span>
                <h3>AAROHAN AI Fellowship</h3>
                <p>AI learning &amp; fellowship program</p>
                <div className="timeline-foot"><span>Visakhapatnam</span><span>2026</span></div>
              </article>
            </div>
            <div className="journey-column">
              <p className="eyebrow journey-label">CERTIFICATION &amp; PRACTICE</p>
              <article className="certificate-card">
                <div className="certificate-icon" aria-hidden="true">✳</div>
                <span className="timeline-date">CERTIFICATION</span>
                <h3>Infosys Certification</h3>
                <p>Infosys · Certificate details can be added here</p>
                <span className="certificate-badge">01 CERTIFICATE</span>
              </article>
              <article className="practice-card">
                <div className="practice-top"><span className="eyebrow">CAREEREZI</span><span className="practice-count">03</span></div>
                <h3>Practice makes progress.</h3>
                <p>Three JavaScript problems solved and counting.</p>
                <div className="practice-bar"><span /></div>
                <span className="practice-caption">JAVASCRIPT · 3 PROBLEMS SOLVED</span>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <p className="eyebrow"><span>04</span> / GET IN TOUCH</p>
            <h2>Have a good<br />one in mind?</h2>
            <p>I’m open to full-time opportunities, collaborations, and conversations about building things that matter.</p>
            <a className="contact-email" href="#contact-form">Send me a message <ArrowIcon diagonal /></a>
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
        <a className="wordmark" href="#home">NB<span>.</span></a>
        <p>Designed with intention. Built by {profile.name.split(" ")[0]}.</p>
        <span>© {new Date().getFullYear()} · VISAKHAPATNAM, IN</span>
      </footer>
    </div>
  );
}

export default App;
