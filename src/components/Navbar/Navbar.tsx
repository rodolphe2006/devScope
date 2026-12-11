"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RiHome5Line, RiMenu3Line, RiCloseLine } from "react-icons/ri";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className={styles.header} ref={headerRef}>
      <nav className={styles.navbar} aria-label="Main navigation">
        <span className={styles.brand}>
          <span className={styles.brandMark} />
          DevScope
        </span>

        <div
          id="navbar-links"
          className={`${styles.links} ${open ? styles.active : ""}`}
        >
          <Link
            href="/"
            className={styles.homeLink}
            onClick={() => setOpen(false)}
          >
            Home
          </Link>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setOpen((isOpen) => !isOpen)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navbar-links"
        >
          {open ? <RiCloseLine /> : <RiMenu3Line />}
        </button>
      </nav>
    </header>
  );
}
