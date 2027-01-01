/* eslint-disable @next/next/no-img-element -- optimized local artwork and SVG icons for static hosting */
import Nav from "./nav";
import Figure from "./figure";
import { projects, jobs } from "./data";
import { ArrowDown, ArrowUpRight, ArrowUp, Globe2 } from "lucide-react";
function Socials() {
  return (
    <div className="social">
      <a href="https://github.com/saadbrayhi">
        <img
          width="22"
          height="22"
          src="/assets/icons/github.svg"
          alt="GitHub"
        />
      </a>
      <a href="https://www.linkedin.com/in/saad-brayhi-425784397">
        <img
          width="21"
          height="21"
          src="/assets/icons/linkedin.svg"
          alt="LinkedIn"
        />
      </a>
    </div>
  );
}
function Artwork({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className="art" aria-hidden="true">
      {project.image ? (
        <>
          <img loading="lazy" alt="" src={"/assets/" + project.image} />
          {project.name !== "SkillTrade" && (
            <strong
              className={project.name === "Pathly" ? "pathly" : undefined}
            >
              {project.name}
            </strong>
          )}
        </>
      ) : (
        <div className="directory">
          <b>Users</b>
          <div className="search">Search users</div>
          {["AL", "MS", "JS", "RK"].map((initials) => (
            <div className="record" key={initials}>
              <span>{initials}</span>
              <i />
              <i />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <section className="hero">
          <div className="intro">
            <small className="role">Software Engineer</small>
            <h1>
              Saad Al
              <br />
              Brayhi
            </h1>
            <p>
              I build web and mobile applications for hospitality, retail and
              car rental businesses using TypeScript, REST APIs and PostgreSQL.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <Socials />
            </div>
            <div className="status">
              <span>
                <Globe2 aria-hidden="true" /> Tripoli, Lebanon
              </span>
              <span>2+ years of experience</span>
            </div>
          </div>
          <Figure />
        </section>
        <div className="stack">
          {[
            "TypeScript",
            "React",
            "Next.js",
            "Angular",
            "Node.js",
            "NestJS",
            "PostgreSQL",
            "Docker",
          ].map((name, i) => (
            <div key={name}>
              <img
                alt=""
                width="25"
                height="25"
                src={
                  "/assets/icons/" +
                  [
                    "typescript",
                    "react",
                    "nextdotjs",
                    "angular",
                    "nodedotjs",
                    "nestjs",
                    "postgresql",
                    "docker",
                  ][i] +
                  ".svg"
                }
              />
              {name}
            </div>
          ))}
        </div>
        <section id="projects">
          <h2>Selected projects</h2>
          {projects.map((p) => (
            <article key={p.name}>
              <Artwork project={p} />
              <div>
                <small>{p.category}</small>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <em>{p.stack}</em>
                <div className="project-links">
                  {p.links.map(([url, label]) => (
                    <a key={url} href={url}>
                      {label} <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </section>
        <section id="experience">
          <h2>Experience</h2>
          {jobs.map(([date, title, company, desc]) => (
            <div className="job" key={company}>
              <small>{date}</small>
              <div>
                <h3>{title}</h3>
                <em>{company}</em>
              </div>
              <p>{desc}</p>
            </div>
          ))}
        </section>
        <section id="about">
          <h2>About me</h2>
          <div>
            <p>
              I’m a software engineer based in Tripoli, Lebanon. My work spans
              customer-facing apps and the systems behind them, from hotel
              reservations to vehicle registration. At VNEXT, I work on an
              enterprise sales CRM using C# and Microsoft Power Platform.
            </p>
            <p>
              I earned a B.Sc. in Computer Science from the Faculty of Science
              at Lebanese University in 2024. I completed artificial
              intelligence training with DOT Lebanon in 2024 and the UX to
              Deployment Bootcamp with NumericSlick and MasarUX in 2026.
            </p>
            <p>Arabic is my native language, and I’m fluent in English.</p>
          </div>
        </section>
        <section id="contact">
          <h2>Let’s talk</h2>
          <a href="mailto:saad.o.brayhi@gmail.com">
            saad.o.brayhi@gmail.com <ArrowUpRight />
          </a>
        </section>
      </main>
      <footer>
        © 2026 Saad Al Brayhi
        <Socials />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
