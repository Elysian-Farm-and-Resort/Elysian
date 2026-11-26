"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { navItems, navCta } from "@/data/Navbar.data";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHeroPage =
    pathname === "/";

  useEffect(() => {
    // Hero pages begin with a transparent header and regain their background
    // as the user scrolls beyond the hero area.
    if (!isHeroPage) return;

    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHeroPage]);

  const isTransparent = isHeroPage && !isScrolled;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`${styles.header} ${isTransparent ? styles.transparent : ""}`}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          href="/"
          className={styles.logo}
          aria-label="Elysian Farms & Resort — Home"
        >
          <Image
            src="/logo.png"
            alt="Elysian Farms & Resort"
            width={100}
            height={70}
            priority
          />
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.href} className={styles.navItem}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${
                    isActive(item.href) ? styles.active : ""
                  }`}
                  aria-current={
                    isActive(item.href) ? "page" : undefined
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* <Link href={navCta.href} className={`btn btn-primary ${styles.ctaDesktop}`}>
          {navCta.label}
        </Link> */}

        <button
          type="button"
          className={styles.menuToggle}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className={styles.hamburger} data-open={mobileOpen} />
        </button>
      </div>

      <nav
        id="mobile-nav"
        className={styles.mobileNav}
        data-open={mobileOpen}
        aria-label="Mobile"
      >
        <ul>
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`${styles.mobileLink} ${
                  isActive(item.href) ? styles.active : ""
                }`}
                aria-current={
                  isActive(item.href) ? "page" : undefined
                }
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}

          <li>
            <Link
              href={navCta.href}
              className={`btn btn-primary ${styles.ctaMobile}`}
              onClick={() => setMobileOpen(false)}
            >
              {navCta.label}
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}