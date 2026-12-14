import { useRef, useState } from "react";
import { NAV_LINKS, PROFILE, SOCIAL_LINKS } from "../../data/portfolioData";
import { useActiveSection } from "../../hooks/useActiveSection";
import { socialIcons } from "../icons/socialIcons";
import "./Navbar.css";

const SECTION_IDS = ["hero", ...NAV_LINKS.map((link) => link.id)];

export default function Navbar() {
  const toggle = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header
      className="navbar"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (menuOpen && event.key === "Escape") {
          closeMenu();
          toggle.current?.focus();
        }
      }}
    >
      <a
        onClick={closeMenu}
        href="#hero"
        className="navbar__logo"
        aria-label={`${PROFILE.firstName} ${PROFILE.lastName} · Ir al inicio`}
      >
        <img src={`${import.meta.env.BASE_URL}jose-sanchez.svg`} alt="" width="50" height="36" />
        <span>
          {PROFILE.firstName} <span className="navbar__logo-accent">{PROFILE.lastName}</span>
        </span>
      </a>

      <button
        ref={toggle}
        aria-controls="primary-navigation"
        className="navbar__hamburger"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-navigation" className="navbar__links" aria-label="Navegación principal">
        {NAV_LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "location" : undefined}
            className="navbar__link"
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="navbar__socials">
        {SOCIAL_LINKS.map(({ label, href, icon }) => {
          const Icon = socialIcons[icon];
          return (
            <a
              key={href}
              href={href}
              target={icon === "mail" ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="navbar__social-link"
              aria-label={label}
            >
              <Icon />
            </a>
          );
        })}
      </div>
    </header>
  );
}
