/* eslint-disable @next/next/no-img-element -- optimized local artwork and SVG icons for static hosting */
import Nav from "./nav";
import Figure from "./figure";
import CopyEmail from "./copy-email";
import { CurrentYear, YearsOfExperience } from "./current";
import { education, jobs, profile, projects, skills } from "./data";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Globe2,
} from "lucide-react";

const careerStart = jobs.map((job) => job.start).sort()[0];
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: profile.url,
  email: "mailto:" + profile.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Tripoli",
    addressCountry: "LB",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Lebanese University" },
  knowsLanguage: ["ar", "en"],
  sameAs: [profile.github, profile.linkedin],
};

function MonthLabel({ value }: { value: string }) {
  const label = new Date(value + "-01T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return <time dateTime={value}>{label}</time>;
}
function Tags({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
function Socials() {
  return (
    <div className="social">
      <a href={profile.github}>
        <img
          width="22"
          height="22"
          src="/assets/icons/github.svg"
          alt="GitHub"
        />
      </a>
      <a href={profile.linkedin}>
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
    <div className="art">
      {project.image ? (
        <img
          loading="lazy"
          width="1440"
          height="973"
          alt={"Screenshot of " + project.name}
          src={"/assets/" + project.image}
        />
      ) : (
        <div className="directory" aria-hidden="true">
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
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
              I build web and mobile applications with TypeScript, REST APIs and
              PostgreSQL, and work on an enterprise sales CRM with C#/.NET.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown />
              </a>
              <a className="secondary" href={profile.cv} download>
                Download CV <Download aria-hidden="true" />
              </a>
              <Socials />
            </div>
            <div className="status">
              <span>
                <Globe2 aria-hidden="true" /> Tripoli, Lebanon
              </span>
              <span>
                <YearsOfExperience
                  since={careerStart}
                  builtAt={new Date().toISOString()}
                />
              </span>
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
            "C#/.NET",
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
                    "dotnet",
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
                <Tags items={p.stack} />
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
          {jobs.map((job) => (
            <div className="job" key={job.company}>
              <small className={job.end ? undefined : "current"}>
                <MonthLabel value={job.start} />
                &nbsp;—&nbsp;
                {job.end ? <MonthLabel value={job.end} /> : "Present"}
              </small>
              <div>
                <h3>{job.title}</h3>
                <em>{job.company}</em>
              </div>
              <div>
                <ul className="highlights">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <Tags items={job.stack} />
              </div>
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
            <p>Arabic is my native language, and I’m fluent in English.</p>
            <h3>Skills</h3>
            <dl className="facts">
              {skills.map(([group, items]) => (
                <div key={group}>
                  <dt>{group}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
            <h3>Education and training</h3>
            <dl className="facts">
              {education.map(([year, title, school]) => (
                <div key={title}>
                  <dt>{year}</dt>
                  <dd>
                    {title}
                    <span>{school}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="contact">
          <h2>Let’s talk</h2>
          <a className="email" href={"mailto:" + profile.email}>
            {profile.email} <ArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-actions">
            <CopyEmail email={profile.email} />
            <a href={profile.cv} download>
              Download CV <Download aria-hidden="true" />
            </a>
            <a href={profile.linkedin}>
              LinkedIn <ArrowUpRight aria-hidden="true" />
            </a>
            <a href={profile.github}>
              GitHub <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <span>
          © <CurrentYear builtAt={new Date().toISOString()} /> {profile.name}
        </span>
        <Socials />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
