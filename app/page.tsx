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
function Artwork({ index }: { index: number }) {
  return (
    <div className={"art a" + index} aria-hidden="true">
      {index === 0 ? (
        <div className="crm">
          <b>VNEXT</b> / Sales pipeline
          <div>
            {["Leads", "Qualified", "Opportunities", "Won"].map((s, i) => (
              <div key={s}>
                {s}
                {Array.from({ length: [3, 2, 3, 1][i] }, (_, j) => (
                  <i key={j} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <img
            alt=""
            src={
              "/assets/" +
              ["", "wetlands.webp", "france.jpg", "skilltrade-preview.jpg"][
                index
              ]
            }
          />
          {index !== 3 && (
            <strong>{index === 1 ? "EarthPulse" : "Pathly"}</strong>
          )}
        </>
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
              I build web and mobile apps, from the interfaces people use to the
              APIs and databases behind them.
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
              <span>Available for work</span>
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
          {projects.map((p, index) => (
            <article key={p.name}>
              <Artwork index={index} />
              <div>
                <small>{p.category}</small>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <em>{p.stack}</em>
                {p.links.map(([url, label]) => (
                  <a key={url} href={url}>
                    {label} <ArrowUpRight />
                  </a>
                ))}
              </div>
            </article>
          ))}
          <details>
            <summary>More projects</summary>
            <h3>User Management</h3>
            <p>
              Angular and Ionic clients share a NestJS API with server-side
              search and pagination.
            </p>
            <a href="https://user-crud-assignment-zeta.vercel.app/">
              Live demo ↗
            </a>
            <a href="https://github.com/saadbrayhi/UserM-Web">Web code ↗</a>
            <a href="https://github.com/saadbrayhi/user-management-mobile">
              Mobile code ↗
            </a>
            <h3>Task Management</h3>
            <p>
              A React task manager with an Express API and PostgreSQL
              persistence.
            </p>
            <a href="https://github.com/saadbrayhi/Tmanagement">
              Source code ↗
            </a>
          </details>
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
              I'm a software engineer based in Tripoli, Lebanon, with over two
              years of experience in hospitality, retail and car rental
              software. My work spans TypeScript interfaces, REST APIs and
              PostgreSQL, and more recently C# and Microsoft Power Platform.
            </p>
            <p>
              I studied Computer Science at Lebanese University (B.Sc., 2024)
              and completed training in AI with DOT Lebanon and UX to Deployment
              with NumericSlick × MasarUX. I speak Arabic and English.
            </p>
          </div>
        </section>
        <section id="contact">
          <h2>Let's talk</h2>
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
