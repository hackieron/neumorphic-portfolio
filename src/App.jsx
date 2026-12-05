import { useEffect, useState } from "react";
import Workshop from "./components/Workshop";
import Robot from "./components/Robot";
import { profile, skillGroups, experience, projects } from "./data";

const NAV = [
  { id: "top", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

function Header() {
  const active = useActiveSection();
  return (
    <header className="site-header">
      <nav className="nav raised" aria-label="Sections">
        <a href="#top" className="nav-brand" aria-label="Kier Russel Albania, back to top">
          <Robot id="brand" size={26} pose="idle" accent="#0F7F6C" />
        </a>
        {NAV.slice(1).map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`nav-link${active === id ? " is-active" : ""}`}
            aria-current={active === id ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="status inset">
          <span className="led led--on" aria-hidden="true" />
          Open to full-time roles
        </p>
        <h1>{profile.name}</h1>
        <p className="hero-role">
          {profile.role} in the {profile.location}.
        </p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn--primary">See my projects</a>
          <a href="#contact" className="btn">Get in touch</a>
        </div>
      </div>
      <Workshop bots={skillGroups} />
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">What I work with</h2>
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.id} className="skill-panel raised" style={{ "--accent": group.accent }}>
            <div className="skill-head">
              <span className="skill-avatar inset">
                <Robot id={`skill-${group.id}`} accent={group.accent} size={34} />
              </span>
              <h3>{group.title}</h3>
            </div>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item} className="chip raised-sm">{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <h2 id="work-title">Where I've worked</h2>
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company} className="timeline-item">
            <span className="timeline-dot raised-sm" aria-hidden="true" />
            <article className="job raised">
              <header className="job-head">
                <div>
                  <h3>{job.role}</h3>
                  <p className="job-company">{job.company}</p>
                </div>
                <p className="job-dates inset">{job.dates}</p>
              </header>
              <ul className="job-points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="tags">
                {job.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Things I've built</h2>
      <div className="projects-grid">
        {projects.map((project) => {
          const isCode = project.url.includes("github.com");
          const wip = project.status !== "Completed";
          return (
            <article key={project.title} className="project raised">
              <p className="project-status">
                <span className={`led ${wip ? "led--amber" : "led--on"}`} aria-hidden="true" />
                {project.status}
              </p>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <ul className="tags">
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a className="btn btn--small" href={project.url} target="_blank" rel="noreferrer">
                {isCode ? "View code" : "Visit site"}
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const send = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="contact raised">
        <div className="contact-info">
          <div className="contact-bot" aria-hidden="true">
            <Robot id="contact" accent="#0F7F6C" size={110} pose="waving" />
          </div>
          <h2 id="contact-title">Let's build something together</h2>
          <p>
            I'm looking for full-time work as a full stack developer. Send a
            message and I'll reply within a couple of days.
          </p>
          <ul className="contact-links">
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.phoneHref}>{profile.phone}</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={send}>
          <label>
            Your name
            <input className="field inset" name="name" value={form.name} onChange={update} required autoComplete="name" />
          </label>
          <label>
            Subject
            <input className="field inset" name="subject" value={form.subject} onChange={update} required />
          </label>
          <label>
            Message
            <textarea className="field inset" name="message" rows="5" value={form.message} onChange={update} required />
          </label>
          <button type="submit" className="btn btn--primary">Write email</button>
          <p className="form-note">Opens your email app with the message filled in.</p>
        </form>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Work />
        <Projects />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}

export default App;
