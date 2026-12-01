// ✏️ EDIT YOUR DETAILS HERE — everything on the page comes from this block.
import Image from "next/image";

const profile = {
  name: "Mendez",
  initials: "M",
  photo: "/profile.jpg", // e.g. "/me.png" (put the image in the public folder)
  photoStyle: "circle", // "circle" = photo cropped inside the circle, "cutout" = transparent PNG that pops out of it
  badge: "Student developer",
  intro:
    "I'm a student developer learning web and Android development, turning ideas into apps that actually work.",
  cv: "/cv.pdf", // put your CV in the public folder as cv.pdf
  aboutTitle: "I'm passionate about creating digital solutions",
  about:
    "Hi, I'm Jenelyn Mendez. I'm taking up BSIT at Holy Cross of Davao College and I'm now in my 2nd year. I started with HTML, CSS and JavaScript, then moved on to Next.js and Android with Firebase.",
  email: "jenelynmendez546643@gmail.com",
  location: "Davao City, Philippines",
  github: "https://github.com/jenelynmendez-code",
  linkedin: "", // add your LinkedIn link here when you have one
  currently:
    "I'm a 2nd year BSIT student building websites and apps. Right now I'm working on this portfolio and learning more Next.js. Next up: more projects!",
};

const techs = ["html", "css", "js", "react", "next", "git"];

const stats = [
  { icon: "calendar", value: "1+", label: "Years coding" },
  { icon: "code", value: "4", label: "Projects built" },
  { icon: "grid", value: "9", label: "Technologies used" },
  { icon: "star", value: "100%", label: "Effort on every project" },
];

const skills = [
  { name: "HTML", icon: "html", level: 85 },
  { name: "CSS", icon: "css", level: 80 },
  { name: "JavaScript", icon: "js", level: 70 },
  { name: "React", icon: "react", level: 65 },
  { name: "Next.js", icon: "next", level: 60 },
  { name: "Firebase", icon: "firebase", level: 60 },
  { name: "Java / Android", icon: "java", level: 60 },
  { name: "Git", icon: "git", level: 55 },
  { name: "Tailwind CSS", icon: "tailwind", level: 50 },
];

const projects = [
        {
    title: "Burger Hauz",
    description: "A burger restaurant website with a hero section and a menu page. Deployed on Vercel.",
    image: "/projects/burger-hauz-new.png",
    link: "https://burgerhauz.vercel.app/",
  },
  {
    title: "This portfolio",
    description: "My personal site made with Next.js. The grid in the background lights up when you move your mouse.",
    image: "/projects/portfolio.jpg",
    link: "https://portfolio-livid-zeta-sf4enbos5l.vercel.app",
  },
  {
    title: "Manga Barcelona App Design",
    description: "A manga reading app I designed in Figma. It has a login page, library, search, history and settings screens.",
    image: "/projects/manga-app.png",
    link: "https://www.figma.com/proto/bFZHUqLWdn2huvgQtwQPnq/Mendez_Act-1?node-id=1-2&starting-point-node-id=13%3A12&t=S97Nzsc6r5kmmccz-1",
  },
    {
    title: "CINEMAX Booking Site",
    description: "A movie ticket booking website with a sign in page and a home page for browsing films. Made with HTML and CSS.",
    image: "/projects/cinemax.png",
    link: "/cinemax/index.html",
  },
];
const figmaUrl =
  "https://www.figma.com/proto/bFZHUqLWdn2huvgQtwQPnq/Mendez_Act-1?node-id=1-2&starting-point-node-id=13%3A12&t=S97Nzsc6r5kmmccz-1";
const figmaEmbed = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`;
/* ---------- small icon helpers ---------- */
const PAPER = "#2a0b11";

function TechIcon({ name }) {
  const p = { viewBox: "0 0 24 24", width: 24, height: 24, "aria-hidden": true };
  const txt = (t, size = 9) => (
    <text x="12" y="16" textAnchor="middle" fontSize={size} fontWeight="800" fill={PAPER} fontFamily="system-ui, sans-serif">{t}</text>
  );
  switch (name) {
    case "html":
      return (<svg {...p}><path d="M4 3h16l-1.5 16L12 21l-6.5-2z" fill="currentColor" />{txt("5", 10)}</svg>);
    case "css":
      return (<svg {...p}><path d="M4 3h16l-1.5 16L12 21l-6.5-2z" fill="currentColor" />{txt("3", 10)}</svg>);
    case "js":
      return (<svg {...p}><rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" />{txt("JS", 8)}</svg>);
    case "react":
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "next":
      return (<svg {...p}><circle cx="12" cy="12" r="10" fill="currentColor" />{txt("N", 11)}</svg>);
    case "git":
      return (
        <svg {...p}>
          <path d="M12 2 22 12 12 22 2 12z" fill="currentColor" />
          <g stroke={PAPER} strokeWidth="1.6" fill="none"><path d="M9 8.5v7M9 10l6 2" /></g>
          <g fill={PAPER}><circle cx="9" cy="8.5" r="1.5" /><circle cx="9" cy="15.5" r="1.5" /><circle cx="15" cy="12" r="1.5" /></g>
        </svg>
      );
    case "firebase":
      return (<svg {...p}><path d="M5.5 17.5 7.5 3l3.2 6L13 5l5.5 12.5-6.5 3.5z" fill="currentColor" /></svg>);
    case "java":
      return (
        <svg {...p} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="currentColor" />
          <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16M9 3c1 1.5-1 2.5 0 4M12.5 3c1 1.5-1 2.5 0 4" />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...p}>
          <path fill="currentColor" d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12z" />
        </svg>
      );
    default:
      return null;
  }
}

function Icon({ name }) {
  const p = {
    width: 22, height: 22, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round",
    strokeLinejoin: "round", "aria-hidden": true,
  };
  switch (name) {
    case "calendar":
      return (<svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>);
    case "code":
      return (<svg {...p}><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg>);
    case "grid":
      return (<svg {...p}><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>);
    case "star":
      return (<svg {...p}><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" /></svg>);
    case "arrow":
      return (<svg {...p} width="16" height="16"><path d="M7 17 17 7M7 7h10v10" /></svg>);
    case "mail":
      return (<svg {...p} width="18" height="18"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>);
    case "pin":
      return (<svg {...p} width="18" height="18"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>);
    case "user":
      return (<svg {...p} width="18" height="18"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>);
    case "github":
      return (
        <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Home() {
  return (
    <main className="page" id="top">
      {/* ---------- Nav ---------- */}
      <header className="wrap topbar">
        <a href="#top" className="brand">
          <span className="logo">{profile.initials}</span>
          {profile.name}
        </a>
        <nav aria-label="Primary">
          <a href="#top">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        {/* spacer keeps the nav centered now that the Hire me button is gone */}
        <span aria-hidden="true" />
      </header>

      {/* ---------- Hero ---------- */}
      <section className="wrap hero">
        <div className="hero-text">
          <span className="badge"><i />{profile.badge}</span>
          <h1>
            Hi, I&apos;m <span className="hl">{profile.name}</span>
            <br />
            I build things for the web.
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="actions">
            <a className="btn solid" href="#projects">
              View my work <Icon name="arrow" />
            </a>
            <a className="btn ghost" href={profile.cv} download>
              Download CV
            </a>
          </div>
          <p className="mini">Technologies I work with</p>
          <ul className="techs">
            {techs.map((t, i) => (
              <li key={t} className={`tc${i % 6}`}><TechIcon name={t} /></li>
            ))}
          </ul>
        </div>

        <div className="visual">
          {/* decorative shapes */}
          <span className="glow" aria-hidden="true" />
          <span className="ring r1" aria-hidden="true" />
          <span className="ring r2" aria-hidden="true" />
          <span className="deco dot d1" aria-hidden="true" />
          <span className="deco dot d2" aria-hidden="true" />
          <span className="deco plus d3" aria-hidden="true" />
          <span className="deco plus d4" aria-hidden="true" />
          <span className="deco diamond d5" aria-hidden="true" />

          <div className="orb" />
          {profile.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={`photo ${profile.photoStyle}`} src={profile.photo} alt={profile.name} />
          ) : (
            <span className="initial">{profile.initials}</span>
          )}

          <svg className="doodle" viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 8C6 30 14 56 52 62" />
            <path d="M42 54l12 8-10 10" />
          </svg>
          <pre className="codecard" aria-hidden="true">

          </pre>
        </div>
      </section>

      {/* ---------- About (full-width band) ---------- */}
      <section className="band" id="about">
        <div className="wrap about">
          <div>
            <p className="label">About me</p>
            <h2>{profile.aboutTitle}</h2>
            <p className="muted">{profile.about}</p>
            <a className="btn ghost small" href="#contact">
              <Icon name="user" /> Learn more about me
            </a>
          </div>
          <ul className="stats">
            {stats.map((s) => (
              <li key={s.label}>
                <span className="chip"><Icon name={s.icon} /></span>
                <div>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Skills ---------- */}
      <section className="wrap section center" id="skills">
        <p className="label">My skills</p>
        <h2 className="title">Technologies I master</h2>
        <ul className="bars">
          {skills.map((s) => (
            <li key={s.name} className="skill">
              <div className="bar-top">
                <span className="chip sm"><TechIcon name={s.icon} /></span>
                <span className="bar-name">{s.name}</span>
                <span className="bar-pct">{s.level}%</span>
              </div>
              <div className="track"><div className="fill" style={{ width: `${s.level}%` }} /></div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Projects (full-width band) ---------- */}
      <section className="band" id="projects">
        <div className="wrap section center">
          <p className="label">Featured projects</p>
          <h2 className="title">Some of my recent work</h2>
          <ul className="work-grid">
            {projects.map((p, i) => {
              const body = (
                <>
                  <div className={`thumb tone-${i % 3}${p.image ? " has-img" : ""}`}>
                    <b className="num">{String(i + 1).padStart(2, "0")}</b>
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.image} alt={p.title} />
                    )}
                  </div>
                  <div className="work-info">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <span className="view">View project <Icon name="arrow" /></span>
                  </div>
                </>
              );
              return (
                <li key={p.title} className="work">
                  {p.link ? (
                    <a href={p.link} target="_blank" rel="noreferrer">{body}</a>
                  ) : (
                    body
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Contact row ---------- */}
            {/* ---------- Figma prototype ---------- */}
      <section className="wrap section center" id="prototype">
        <p className="label">Live prototype</p>
        <h2 className="title">Manga Barcelona App Design</h2>
        <div className="figma-frame">
          <iframe
            src={figmaEmbed}
            title="Manga Barcelona App Design prototype"
            allowFullScreen
          />
        </div>
        <a className="btn ghost small" href={figmaUrl} target="_blank" rel="noreferrer">
          Open in Figma <Icon name="arrow" />
        </a>
      </section>
      <section className="wrap contact-row" id="contact">
        <div>
          <p className="label">Let&apos;s work together</p>
          <h2>Have a project in mind?</h2>
          <p className="muted">I&apos;m open to internships and small projects. Let&apos;s build something good.</p>
          <a className="btn solid small" href={`mailto:${profile.email}`}>Get in touch</a>
        </div>

        <div className="quote-card">
          <span className="qmark" aria-hidden="true">&ldquo;</span>
          <p>{profile.currently}</p>
          <div className="qwho">
            <span className="mini-avatar">{profile.initials}</span>
            <div><b>{profile.name}</b><small>{profile.badge}</small></div>
          </div>
        </div>

        <div>
          <p className="label">Follow me</p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><b>in</b></a>
            )}
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
          </div>
          <p className="contact-line"><Icon name="mail" /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p className="contact-line"><Icon name="pin" /> {profile.location}</p>
        </div>
      </section>

      <footer className="wrap footer">
        <span>© 2026 {profile.name}. All rights reserved.</span>
        <span>Made with <i aria-label="love">♥</i> by {profile.name}</span>
      </footer>
    </main>
  );
}