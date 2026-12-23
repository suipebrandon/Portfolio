"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";

const sections = ["projects", "about", "journey", "resources", "contact"];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [glass, setGlass] = useState(false);
  const [section, setSection] = useState("");

  useEffect(() => {
    const update = () => {
      setGlass(scrollY > 12);
      let current = "";
      for (const id of sections) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= innerHeight / 3) current = id;
      }
      setSection(current);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // Inner pages light up the section they belong to.
  const active = pathname === "/" ? section : pathname.split("/")[1];
  const close = () => setOpen(false);

  return (
    <nav aria-label="Main" className={`${glass ? "is-glass" : ""} ${open ? "is-open" : ""}`}>
      <Link className="nav-brand" href="/" onClick={close}>
        <Image
          className="brand-mark only-dark"
          src="/images/logo-white.svg"
          alt=""
          width={33}
          height={34}
          loading="eager"
        />
        <Image
          className="brand-mark only-light"
          src="/images/logo-navy.svg"
          alt=""
          width={33}
          height={34}
          loading="eager"
        />
        <span className="brand-name">
          Brandon <b>Stack</b>
        </span>
      </Link>
      <ThemeToggle />
      <button
        type="button"
        className="nav-menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {sections.map((id) => (
        <Link
          key={id}
          href={`/#${id}`}
          className={`nav-link ${active === id ? "on" : ""}`}
          aria-current={active === id || undefined}
          onClick={close}
        >
          {id[0].toUpperCase() + id.slice(1)}
        </Link>
      ))}
      <Link className="nav-hire" href="/#contact" onClick={close}>
        Hire me
      </Link>
    </nav>
  );
}
