import { useEffect, useRef, useState } from "react";
import Workshop from "./components/Workshop";
import Robot from "./components/Robot";
import CatPlay from "./components/CatPlay";
import { CardBody, CardContainer, CardItem } from "./components/ui/3d-card";
import { TextGenerateEffect } from "./components/ui/text-generate-effect";
import { Toggle } from "./vendor/bencho/Toggle";
import "./vendor/bencho/Toggle.css";
import { setSoundEnabled, sfx, useSoundEnabled } from "./lib/sound";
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

function SoundSwitch() {
  const enabled = useSoundEnabled();
  return (
    <div className="sound-switch" title={enabled ? "Sounds on" : "Sounds off"}>
      <Toggle
        checked={enabled}
        label="Interface sounds"
        onChange={(next) => {
          setSoundEnabled(next);
          if (next) sfx("glint");
        }}
      />
    </div>
  );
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
            onClick={() => sfx("step")}
          >
            {label}
          </a>
        ))}
        <SoundSwitch />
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
        <TextGenerateEffect className="hero-intro" words={profile.intro} delay={0.3} />
        <div className="hero-actions">
          <a href="#projects" className="btn btn--primary" onClick={() => sfx("tick")}>
            See my projects
          </a>
          <a href="#contact" className="btn" onClick={() => sfx("tick")}>
            Get in touch
          </a>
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
            <CardContainer
              key={project.title}
              containerClassName="py-0 h-full"
              className="w-full h-full"
            >
              <CardBody className="project raised h-full w-full">
                <CardItem as="p" translateZ={20} className="project-status">
                  <span className={`led ${wip ? "led--amber" : "led--on"}`} aria-hidden="true" />
                  {project.status}
                </CardItem>
                <CardItem as="h3" translateZ={50}>
                  {project.title}
                </CardItem>
                <CardItem as="p" translateZ={30} className="project-desc w-full">
                  {project.description}
                </CardItem>
                <CardItem as="ul" translateZ={40} className="tags">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </CardItem>
                <CardItem
                  as="a"
                  translateZ={60}
                  className="btn btn--small"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sfx("tick")}
                >
                  {isCode ? "View code" : "Visit site"}
                </CardItem>
              </CardBody>
            </CardContainer>
          );
        })}
      </div>
    </section>
  );
}

// One form field with the Transitions.dev "error state shake": when
// `errorSignal` changes, the field shakes and its message shows, then both
// fade back after a few seconds. Typing clears the error at once.
function Field({ label, name, value, onChange, message, errorSignal, multiline, ...rest }) {
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const timers = useRef([]);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    wrapRef.current?.classList.remove("is-error");
    inputRef.current?.classList.remove("is-error", "is-shaking");
  };

  useEffect(() => {
    const wrap = wrapRef.current;
    const input = inputRef.current;
    if (!errorSignal || !wrap || !input) return;
    clear();
    wrap.classList.add("is-error");
    input.classList.add("is-error");
    void input.offsetWidth; // restart the shake from rest
    input.classList.add("is-shaking");
    timers.current.push(
      setTimeout(() => input.classList.remove("is-shaking"), 300),
      setTimeout(clear, 300 + 3000)
    );
    return clear;
  }, [errorSignal]);

  const Tag = multiline ? "textarea" : "input";
  const id = `field-${name}`;
  return (
    <div className="t-input-wrap form-field" ref={wrapRef}>
      <label htmlFor={id}>{label}</label>
      <Tag
        ref={inputRef}
        id={id}
        name={name}
        value={value}
        onChange={(e) => {
          clear();
          onChange(e);
        }}
        className="field inset t-input"
        aria-describedby={`${id}-error`}
        {...rest}
      />
      <p className="t-error-msg field-error" id={`${id}-error`} role="alert">
        {message}
      </p>
    </div>
  );
}

const FIELD_MESSAGES = {
  name: "Add your name so I know who's writing.",
  subject: "Add a subject.",
  message: "Write a message before sending.",
};

function Contact() {
  const [form, setForm] = useState({ name: "", subject: "", message: "" });
  const [errors, setErrors] = useState({ name: 0, subject: 0, message: 0 });
  const [opened, setOpened] = useState(0);
  const [buttonLabel, setButtonLabel] = useState("Write email");
  const labelRef = useRef(null);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Transitions.dev "text states swap": the old label exits up with a blur,
  // the new one rises in from below.
  const swapLabel = (next) => {
    const el = labelRef.current;
    if (!el) return setButtonLabel(next);
    el.classList.add("is-exit");
    setTimeout(() => {
      setButtonLabel(next);
      el.classList.remove("is-exit");
      el.classList.add("is-enter-start");
      void el.offsetHeight;
      el.classList.remove("is-enter-start");
    }, 150);
  };

  const send = (e) => {
    e.preventDefault();
    const missing = Object.keys(FIELD_MESSAGES).filter((key) => !form[key].trim());
    if (missing.length) {
      setErrors((prev) => {
        const next = { ...prev };
        missing.forEach((key) => (next[key] += 1));
        return next;
      });
      sfx("buzz");
      return;
    }

    const body = `${form.message}\n\n${form.name}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(body)}`;
    setOpened((n) => n + 1);
    sfx("landed");
    swapLabel("Email draft opened");
    setTimeout(() => swapLabel("Write email"), 4000);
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

        <form className="contact-form" onSubmit={send} noValidate>
          <Field label="Your name" name="name" value={form.name} onChange={update}
            message={FIELD_MESSAGES.name} errorSignal={errors.name} autoComplete="name" />
          <Field label="Subject" name="subject" value={form.subject} onChange={update}
            message={FIELD_MESSAGES.subject} errorSignal={errors.subject} />
          <Field label="Message" name="message" value={form.message} onChange={update}
            message={FIELD_MESSAGES.message} errorSignal={errors.message} multiline rows="5" />
          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              <span className="t-text-swap" ref={labelRef}>{buttonLabel}</span>
            </button>
            {opened > 0 && (
              <span key={opened} className="t-success-check success-check" data-state="in" aria-hidden="true">
                <svg viewBox="0 0 48 48" width="36" height="36" fill="none">
                  <path d="M12 25 L20 33 L36 16" stroke="currentColor" strokeWidth="4.5"
                    strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            )}
          </div>
          <p className="form-note" role="status">
            {opened > 0
              ? "Your email app should now have the message ready to send."
              : "Opens your email app with the message filled in."}
          </p>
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
      <CatPlay />
      <footer className="footer">
        <p>© {new Date().getFullYear()} {profile.name}</p>
      </footer>
    </>
  );
}

export default App;
