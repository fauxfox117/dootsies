"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useViewTransition } from "@/hooks/useViewTransition";
import "./NavBar.css";

const LINKS = [
  { label: "menu", href: "/menu" },
  { label: "reservations", href: "/reservation" },
  {
    label: "gift cards",
    href: "https://order.toasttab.com/egiftcards/dootsies-1233-pendleton-street",
  },
];

const ABOUT_LINK = { label: "about", href: "/about" };

function NavBar() {
  const { navigateWithTransition } = useViewTransition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = (event, href) => {
    setIsMenuOpen(false);
    if (href.startsWith("#")) return;
    event.preventDefault();
    navigateWithTransition(href);
  };

  const renderLink = ({ label, href }) => (
    <Link
      key={label}
      href={href}
      className="nav-bar-link"
      onClick={(event) => handleClick(event, href)}
    >
      {label}
    </Link>
  );

  return (
    <nav className={`nav-bar${isMenuOpen ? " is-menu-open" : ""}`}>
      <div
        className={`nav-bar-menu${isMenuOpen ? " is-open" : ""}`}
        id="mobile-nav-menu"
      >
        <div className="nav-bar-links nav-bar-links-left">
          {renderLink(LINKS[0])}
          {renderLink(ABOUT_LINK)}
        </div>
        <div className="nav-bar-links nav-bar-links-right">
          {LINKS.slice(1).map(renderLink)}
        </div>
      </div>
      <Link
        href="/"
        className="nav-bar-logo"
        aria-label="Dootsie's home"
        onClick={(event) => handleClick(event, "/")}
      >
        <Image
          src="/dootsies-logo.png"
          alt="Dootsie's"
          width={2733}
          height={1108}
          sizes="(max-width: 800px) 160px, (max-width: 1600px) 20vw, 320px"
          loading="eager"
          fetchPriority="high"
        />
      </Link>
      <button
        type="button"
        className={`nav-bar-toggle${isMenuOpen ? " is-open" : ""}`}
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMenuOpen}
        aria-controls="mobile-nav-menu"
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

export default NavBar;
