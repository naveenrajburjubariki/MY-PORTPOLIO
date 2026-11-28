import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Database,
  Eye,
  Layers3,
  Mail,
  Menu,
  MonitorSmartphone,
  Palette,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./fynity.css";

const navigation = [
  ["home", "Home"],
  ["about", "About Us"],
  ["services", "Services"],
  ["projects", "Projects"],
  ["team", "Our Team"],
  ["contact", "Contact"],
];

const stack = [
  { label: "MongoDB", Icon: Database },
  { label: "Express.js", Icon: Server },
  { label: "React.js", Icon: Code2 },
  { label: "Node.js", Icon: Workflow },
  { label: "JavaScript", Icon: Braces },
  { label: "Tailwind CSS", Icon: Layers3 },
];

const features = [
  { title: "Lightning Fast", copy: "Thoughtful architecture and efficient code keep the experience responsive.", Icon: Rocket },
  { title: "Secure & Reliable", copy: "Dependable foundations, careful validation, and security-minded delivery.", Icon: ShieldCheck },
  { title: "Modern Technology", copy: "Current, maintainable tools chosen to fit your product—not just a trend.", Icon: Code2 },
  { title: "Expert Team", copy: "A focused team that values collaboration, clarity, and quality at every step.", Icon: Users },
];

const pillars = [
  { title: "Our Mission", copy: "Make well-crafted digital products accessible to ambitious teams and growing businesses.", Icon: Target },
  { title: "Our Vision", copy: "Help organizations build useful technology that creates lasting value for the people they serve.", Icon: Eye },
  { title: "Why Fynity", copy: "One collaborative partner for product design, engineering, and dependable delivery.", Icon: Check },
];

const services = [
  { title: "Full Stack Web Development", copy: "Complete web products built from interface to API.", Icon: MonitorSmartphone },
  { title: "MERN Stack Development", copy: "MongoDB, Express, React, and Node.js solutions.", Icon: Workflow },
  { title: "Responsive Website Design", copy: "Clear, accessible experiences for every screen size.", Icon: MonitorSmartphone },
  { title: "UI/UX Design", copy: "Intuitive journeys shaped around real user needs.", Icon: Palette },
  { title: "API Development", copy: "Well-structured REST APIs with thoughtful validation.", Icon: Braces },
  { title: "Database Management", copy: "Data models designed for consistency and growth.", Icon: Database },
];

const projects = [
  {
    name: "Digital Product Platform",
    category: "WEB APPLICATION",
    copy: "A flexible foundation for bringing a service online with a focused, easy-to-use customer journey.",
    stack: ["React", "Node.js", "MongoDB"],
    Icon: Layers3,
  },
  {
    name: "Operations Dashboard",
    category: "BUSINESS TOOL",
    copy: "A clear workspace for teams to review key activity and manage day-to-day operations.",
    stack: ["MERN", "REST API", "Tailwind CSS"],
    Icon: Workflow,
  },
  {
    name: "Customer Experience Website",
    category: "RESPONSIVE WEBSITE",
    copy: "A responsive, brand-led experience designed to make essential information easy to find.",
    stack: ["React", "UI/UX", "Responsive"],
    Icon: MonitorSmartphone,
  },
];

const team = [
  { name: "Alex Morgan", role: "Product & Strategy", initials: "AM", skills: ["Product thinking", "Planning"] },
  { name: "Jordan Lee", role: "Full-Stack Developer", initials: "JL", skills: ["React", "Node.js", "MongoDB"] },
  { name: "Sam Rivera", role: "UI/UX Designer", initials: "SR", skills: ["Research", "Interface design"] },
];

function Logo({ footer = false }) {
  return (
    <a className="flex items-center gap-3" href="#home" aria-label="Fynity, home">
      <span className="grid h-10 w-10 place-items-center border border-fynity-gold/60 text-sm font-semibold tracking-[.18em] text-fynity-lightGold">
        <span>F<span className="text-fynity-gold">.</span></span>
      </span>
      <span className="flex flex-col gap-0.5">
        <strong className="text-[17px] font-semibold tracking-[.15em] text-white">FYNITY</strong>
        {footer && <small className="text-[9px] uppercase tracking-[.18em] text-fynity-muted">Digital Studio</small>}
      </span>
    </a>
  );
}

function DemoDialog({ onClose }) {
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-black/75 p-5" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="w-full max-w-xl border border-white/15 bg-fynity-panel p-6 shadow-2xl sm:p-9" role="dialog" aria-modal="true" aria-labelledby="demo-title">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="fynity-overline">A FYNITY PREVIEW</p>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-white" id="demo-title">From first idea to launch.</h2>
          </div>
          <button type="button" className="grid h-10 w-10 shrink-0 place-items-center border border-white/20 text-white hover:border-fynity-gold" onClick={onClose} aria-label="Close preview">
            <X size={18} />
          </button>
        </div>
        <p className="mt-4 text-sm leading-7 text-fynity-muted">A short look at how we partner with you to shape a practical, polished digital product.</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {[
            ["01", "Discover", "Understand the goal and the people it serves."],
            ["02", "Build", "Design and develop in focused, testable steps."],
            ["03", "Deliver", "Launch with a maintainable foundation."],
          ].map(([number, title, copy]) => (
            <div className="border border-white/10 bg-fynity-base p-4" key={number}>
              <span className="fynity-overline">{number}</span>
              <h3 className="mt-3 font-medium text-white">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-fynity-muted">{copy}</p>
            </div>
          ))}
        </div>
        <a className="fynity-gold-button mt-7" href="#contact" onClick={onClose}>Talk about your project <ArrowRight size={16} /></a>
      </section>
    </div>
  );
}

function FynityPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [demoOpen, setDemoOpen] = useState(false);
  const [formState, setFormState] = useState({ status: "idle", message: "" });

  useEffect(() => {
    document.title = "Fynity — Digital products, thoughtfully built";
    const metaDescription = document.querySelector('meta[name="description"]');
    const previousDescription = metaDescription?.content;
    if (metaDescription) metaDescription.content = "Fynity builds thoughtful digital products with the MERN stack.";

    const sections = navigation
      .map(([id]) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActiveSection(visible[0].target.id);
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      document.title = "Naveen Burju Bariki — Developer Portfolio";
      if (metaDescription && previousDescription) metaDescription.content = previousDescription;
    };
  }, []);

  async function handleContactSubmit(event) {
    event.preventDefault();
    setFormState({ status: "sending", message: "" });
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Your message could not be sent. Please try again.");
      formElement.reset();
      setFormState({ status: "success", message: "Thanks for reaching out. We’ll be in touch soon." });
    } catch (error) {
      setFormState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="fynity-page">
      <header className="fynity-nav sticky top-0 z-50">
        <div className="fynity-container flex min-h-[76px] items-center justify-between gap-6">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {navigation.map(([id, label]) => (
              <a className={`fynity-nav-link ${activeSection === id ? "is-active text-white" : ""}`} href={`#${id}`} key={id}>{label}</a>
            ))}
          </nav>
          <a className="fynity-gold-button hidden min-h-[40px] px-4 lg:inline-flex" href="#contact">Get Started <ArrowUpRight size={15} /></a>
          <button className="grid h-10 w-10 place-items-center border border-white/20 text-white lg:hidden" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="fynity-mobile-panel px-5 pb-5 lg:hidden" aria-label="Mobile navigation">
            <div className="fynity-container">
              {navigation.map(([id, label]) => (
                <a className="fynity-mobile-link" href={`#${id}`} key={id} onClick={closeMenu}>{label}</a>
              ))}
              <a className="fynity-gold-button mt-4" href="#contact" onClick={closeMenu}>Get Started <ArrowUpRight size={15} /></a>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="fynity-hero" id="home">
          <div className="fynity-container fynity-hero-grid">
            <div>
              <p className="fynity-overline">YOUR DIGITAL PRODUCT PARTNER</p>
              <h1>Build. Innovate.<br /><em className="fynity-display">Transform the Future.</em></h1>
              <p className="fynity-hero-copy">Crafting modern digital experiences with the power of MERN Stack.</p>
              <div className="fynity-hero-actions">
                <a className="fynity-gold-button" href="#projects">Explore Our Work <ArrowRight size={16} /></a>
                <button className="fynity-outline-button" type="button" onClick={() => setDemoOpen(true)}><Eye size={16} /> Watch Demo</button>
              </div>
              <div className="mt-9 flex items-center gap-3 text-xs text-fynity-muted">
                <span className="h-px w-9 bg-fynity-gold" /> Product thinking meets practical engineering
              </div>
            </div>
            <div className="fynity-visual" aria-label="Illustration of the Fynity web development experience">
              <div className="fynity-laptop">
                <div className="fynity-laptop-screen">
                  <div className="fynity-screen-inner">
                    <div className="fynity-screen-nav"><span className="fynity-screen-brand">FYNITY</span><span>About　 Services　 Work</span><span className="text-fynity-gold">●</span></div>
                    <div className="fynity-screen-content">
                      <p className="fynity-screen-kicker">DIGITAL PRODUCTS, THOUGHTFULLY BUILT</p>
                      <h2 className="fynity-screen-title">Ideas into <em>experiences.</em></h2>
                      <div className="fynity-screen-lines"><span /><span /><span /></div>
                      <div className="fynity-screen-tiles"><div className="fynity-screen-tile" /><div className="fynity-screen-tile" /><div className="fynity-screen-tile" /></div>
                    </div>
                  </div>
                </div>
                <div className="fynity-laptop-base" />
              </div>
              <div className="fynity-orbit-tag"><Sparkles size={15} /> MERN stack solutions</div>
            </div>
          </div>
        </section>

        <section className="fynity-stack py-6" id="technology" aria-label="Technology stack">
          <div className="fynity-container flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <p className="fynity-overline !text-[10px]">BUILT WITH THE MERN STACK</p>
            {stack.map(({ label, Icon }) => <div className="fynity-stack-item" key={label}><Icon size={17} /> {label}</div>)}
          </div>
        </section>

        <section className="fynity-section" id="about">
          <div className="fynity-container">
            <p className="fynity-overline">WHAT WE STAND FOR</p>
            <div className="mt-4 grid gap-9 md:grid-cols-[.8fr_1.2fr] md:items-end">
              <h2 className="fynity-section-title">Technology should make progress <span className="fynity-display text-fynity-lightGold">feel possible.</span></h2>
              <p className="fynity-section-copy">Fynity is a digital product studio for teams that want to move forward with clarity. We bring design and development together to turn business needs into useful web experiences.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {pillars.map(({ title, copy, Icon }) => (
                <article className="fynity-about-card" key={title}>
                  <Icon size={21} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fynity-section bg-fynity-panel/60" id="features">
          <div className="fynity-container">
            <p className="fynity-overline">THE FYNITY DIFFERENCE</p>
            <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <h2 className="fynity-section-title">A better foundation<br /><span className="fynity-display text-fynity-lightGold">for what’s next.</span></h2>
              <p className="fynity-section-copy !mt-0">Reliable engineering and a considered experience, without unnecessary complexity.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ title, copy, Icon }) => (
                <article className="fynity-feature-card" key={title}>
                  <span className="fynity-feature-icon"><Icon size={19} /></span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fynity-section" id="services">
          <div className="fynity-container">
            <p className="fynity-overline">WHAT WE DO</p>
            <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="fynity-section-title">Services made for<br /><span className="fynity-display text-fynity-lightGold">real-world needs.</span></h2>
              <p className="fynity-section-copy !mt-0">Flexible capabilities for every stage of your digital product.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(({ title, copy, Icon }) => (
                <article className="fynity-service-card" key={title}>
                  <Icon size={21} />
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fynity-section bg-fynity-panel/60" id="projects">
          <div className="fynity-container">
            <p className="fynity-overline">SELECTED WORK</p>
            <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="fynity-section-title">Ideas, shaped into<br /><span className="fynity-display text-fynity-lightGold">digital products.</span></h2>
              <p className="fynity-section-copy !mt-0">Sample project concepts. Replace with approved client work and links before launch.</p>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map(({ name, category, copy, stack: projectStack, Icon }) => (
                <article className="fynity-project-card" key={name}>
                  <div className="fynity-project-art"><Icon strokeWidth={1.15} /></div>
                  <div className="fynity-project-body">
                    <p className="fynity-overline !text-[9px]">{category}</p>
                    <h3 className="mt-2">{name}</h3>
                    <p>{copy}</p>
                    <div className="fynity-project-tags">{projectStack.map((technology) => <span key={technology}>{technology}</span>)}</div>
                    <div className="fynity-project-actions">
                      <span><ArrowUpRight size={14} /> Demo link to be added</span>
                      <span><Code2 size={14} /> Repository to be added</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fynity-section" id="team">
          <div className="fynity-container">
            <p className="fynity-overline">OUR TEAM</p>
            <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="fynity-section-title">Good work is a<br /><span className="fynity-display text-fynity-lightGold">team effort.</span></h2>
              <p className="fynity-section-copy !mt-0">Editable sample profiles shown for layout preview. Replace with confirmed team members before publishing.</p>
            </div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <article className="fynity-team-card" key={member.name}>
                  <div className="flex items-center justify-between gap-4">
                    <div className="fynity-avatar" aria-label={`Sample profile illustration for ${member.name}`}>{member.initials}</div>
                    <span className="fynity-team-placeholder">SAMPLE PROFILE</span>
                  </div>
                  <h3>{member.name}</h3>
                  <span className="fynity-team-role">{member.role}</span>
                  <p>{member.skills.join(" · ")}</p>
                  <div className="mt-4 flex gap-3 border-t border-white/10 pt-4 text-xs text-fynity-muted">
                    <span>Social profile to be added</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fynity-section bg-fynity-panel/60" id="contact">
          <div className="fynity-container grid gap-12 md:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="fynity-overline">LET’S TALK</p>
              <h2 className="fynity-section-title mt-4">Have a good idea?<br /><span className="fynity-display text-fynity-lightGold">Let’s build it.</span></h2>
              <p className="fynity-section-copy">Tell us what you’re working on. We’ll get back to you to discuss the right next step.</p>
              <a className="mt-6 inline-flex items-center gap-2 text-sm text-fynity-lightGold" href="#contact-form"><Mail size={16} /> Use the project inquiry form</a>
            </div>
            <form className="fynity-contact-form" id="contact-form" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label>Full Name<input name="name" autoComplete="name" maxLength="100" placeholder="Your name" required /></label>
                <label>Email Address<input name="email" type="email" autoComplete="email" maxLength="254" placeholder="you@company.com" required /></label>
              </div>
              <label>Subject<input name="subject" maxLength="150" placeholder="How can we help?" required /></label>
              <label>Message<textarea name="message" maxLength="3000" placeholder="Tell us a little about your project..." required /></label>
              <div className="flex flex-wrap items-center gap-4">
                <button className="fynity-gold-button" type="submit" disabled={formState.status === "sending"}>
                  {formState.status === "sending" ? "Sending..." : "Send message"} <Send size={15} />
                </button>
                {formState.message && <p className="fynity-form-status" role="status">{formState.message}</p>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="fynity-footer py-12">
        <div className="fynity-container grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo footer />
            <p className="mt-4 max-w-xs text-sm leading-7 text-fynity-muted">A digital product studio crafting modern, useful experiences with the MERN stack.</p>
            <div className="mt-5 flex items-center gap-4 text-fynity-gold" aria-label="Social profiles to be added">
              <span aria-label="LinkedIn profile to be added"><Users size={17} /></span>
              <span aria-label="GitHub profile to be added"><Code2 size={17} /></span>
              <span aria-label="Email"><Mail size={17} /></span>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Quick Links</h2>
            <div className="grid gap-3">{navigation.map(([id, label]) => <a className="fynity-footer-link" href={`#${id}`} key={id}>{label}</a>)}</div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Services</h2>
            <div className="grid gap-3">{services.slice(0, 4).map((service) => <a className="fynity-footer-link" href="#services" key={service.title}>{service.title}</a>)}</div>
          </div>
          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Portfolio</h2>
            <Link className="fynity-footer-link inline-flex items-center gap-2" to="/">Personal portfolio <ArrowUpRight size={14} /></Link>
            <a className="mt-3 block text-sm text-fynity-muted hover:text-fynity-lightGold" href="#contact">Start a conversation</a>
          </div>
        </div>
        <div className="fynity-container mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-fynity-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Fynity Digital Studio. All rights reserved.</span>
          <span>Thoughtful design. Dependable engineering.</span>
        </div>
      </footer>
      {demoOpen && <DemoDialog onClose={() => setDemoOpen(false)} />}
    </div>
  );
}

export default FynityPage;
