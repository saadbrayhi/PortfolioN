"use client";
import { useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <header
      id="top"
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
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#about">About</a>
      </nav>
      <a className="talk" href="#contact" onClick={() => setOpen(false)}>
        Let’s talk <ArrowUpRight />
      </a>
    </header>
  );
}
