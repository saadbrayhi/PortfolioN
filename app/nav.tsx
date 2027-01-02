"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["projects", "Projects"],
  ["experience", "Experience"],
  ["about", "About"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const button = useRef<HTMLButtonElement>(null);

  // A section is current while it crosses a thin band in the upper viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setActive(target.id);
          else setActive((id) => (id === target.id ? "" : id));
        }
      },
      { rootMargin: "-35% 0px -64% 0px" },
    );
    for (const [id] of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          button.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <a
        className="brand"
        href="#top"
        aria-label="Saad Al Brayhi home"
        onClick={() => setOpen(false)}
      >
        SB
      </a>
      <button
        className="toggle"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="links"
        ref={button}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav
        id="links"
        className={open ? "open" : ""}
        onClick={() => setOpen(false)}
      >
        {links.map(([id, label]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="talk" href="#contact" onClick={() => setOpen(false)}>
        Let’s talk <ArrowUpRight />
      </a>
    </header>
  );
}
