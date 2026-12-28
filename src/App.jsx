import { useEffect, useState } from "react";
import { me, stats, projects, skills, jobs, roles } from "./data.js";
import { useReveal, useCountUp, useTypewriter } from "./hooks.js";
import Background from "./Background.jsx";

function initialTheme() {
  try { const s = localStorage.getItem("theme"); if (s) return s; } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const ref = useReveal();
  return <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>{children}</Tag>;
}

function Stat({ value, label, run }) {
  const m = value.match(/^(\d+)(.*)$/);
  const n = useCountUp(Number(m[1]), run);
  return (
    <div>
      <dt>{n}{m[2]}</dt>
      <dd>{label}</dd>
    </div>
  );
}

function StatsRow() {
  const ref = useReveal();
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return (
    <dl className="stats reveal" ref={ref}>
      {stats.map(([v, l]) => <Stat key={v} value={v} label={l} run={run} />)}
    </dl>
  );
}
function ContactEmail({ email }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this email address:", email);
    }
  };

  return (
    <div className="email-box">
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <button className="copy" onClick={copy}>
        {copied ? "Copied" : "Copy email"}
      </button>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState(initialTheme);
  const role = useTypewriter(roles);
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScroll(max > 0 ? scrollY / max : 0);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${scroll})` }} />
      <header>
        <a href="#top" className="logo"><span>SF</span> Shahnur</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
          <button className="theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Switch colour theme">
            {theme === "dark" ? "Light" : "Dark"}
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <Background />
          <div className="blob b1" /><div className="blob b2" />
          <div className="hero-inner">
            <p className="hello reveal show">Hello, I'm</p>
            <h1 className="reveal show" style={{ "--d": "120ms" }}>{me.name}</h1>
            <p className="role reveal show" style={{ "--d": "240ms" }}>
              <span>{role}</span><span className="caret" />
            </p>
            <p className="intro reveal show" style={{ "--d": "360ms" }}>{me.intro}</p>
            <div className="actions reveal show" style={{ "--d": "480ms" }}>
            <a className="primary" href="#contact">Hire me</a>
              {me.cv && <a href={me.cv} download>Download CV</a>}
              <a href={me.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={me.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          {me.photo && <img className="photo" src={me.photo} alt={me.name} />}
          <a href="#projects" className="scroll-hint" aria-label="Scroll to projects"><span /></a>
        </section>

        <StatsRow />

        <section id="projects">
          <Reveal as="h2">Selected projects</Reveal>
          <div className="grid">
            {projects.map((p, i) => (
              <Reveal as="article" key={p.title} delay={i * 110}>
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <small>{p.tech}</small>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills">
          <Reveal as="h2">Skills</Reveal>
          {Object.entries(skills).map(([k, v], i) => (
            <Reveal className="row" key={k} delay={i * 80}>
              <h3>{k}</h3>
              <div className="chips">{v.split(", ").map(c => <span key={c}>{c}</span>)}</div>
            </Reveal>
          ))}
        </section>

        <section id="experience">
          <Reveal as="h2">Experience</Reveal>
          <div className="timeline">
            {jobs.map((j, i) => (
              <Reveal className="job" key={j.title} delay={i * 120}>
                <div className="dot" />
                <small>{j.when}</small>
                <h3>{j.title}</h3>
                <p className="place">{j.place}</p>
                <ul>{j.points.map(x => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
            <Reveal className="job" delay={240}>
              <div className="dot" />
              <small>2018 – 2022</small>
              <h3>BSc in Computer Science and Engineering</h3>
              <p className="place">Daffodil International University, Dhaka</p>
            </Reveal>
          </div>
        </section>

        <section id="contact" className="contact">
  <Reveal as="h2">Let's build something solid.</Reveal>
  <Reveal delay={120}>
    <p>Open to full-time Laravel backend roles. Send a message and I will reply within a day.</p>
    <ContactEmail email={me.email} />
    <p className="muted">{me.phone && `${me.phone} · `}{me.location}</p>
  </Reveal>
</section>
        <footer>© {new Date().getFullYear()} {me.name}</footer>
      </main>
    </>
  );
}
