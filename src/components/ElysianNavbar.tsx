"use client";

import { useState } from "react";
import Image from "next/image";
import { elysianContact, navItems, whatsappUrl } from "@/data/elysian.data";

export function ElysianNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="elysian-nav">
      <a href="#home" className="elysian-brand" onClick={() => setOpen(false)}>
        <Image src="/logo.png" alt="" width={42} height={42} className="elysian-brand-logo" priority />
        <span>
          <strong>Elysian</strong>
          <small>Farms & Resort</small>
        </span>
      </a>

      <nav className={`elysian-nav-links ${open ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </nav>

      <a
        className="elysian-nav-whatsapp"
        href={whatsappUrl("Hello, I would like to enquire about Elysian Farms & Resort.")}
        target="_blank"
        rel="noreferrer"
      >
        Let&apos;s talk <span aria-hidden="true">↗</span>
      </a>

      <button
        className="elysian-menu"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "×" : "☰"}
      </button>
    </header>
  );
}
