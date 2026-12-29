"use client";

import { useState } from "react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#prices", label: "Prices" },
  { href: "#samples", label: "Samples" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="logo" href="#top" onClick={() => setOpen(false)}>
          <span className="logo-mark" aria-hidden="true">
            A
          </span>
          AshtonInc
        </a>
        <nav className="nav-desktop" aria-label="Primary">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn btn-primary header-cta" href="#contact">
          Get a Free Quote
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" className="nav-mobile" aria-label="Mobile">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="btn btn-primary" href="#contact" onClick={() => setOpen(false)}>
            Get a Free Quote
          </a>
        </nav>
      ) : null}
    </header>
  );
}
