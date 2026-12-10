
import { useState, useEffect } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 250);
      setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Internships", href: "#internships" },
    { name: "Certifications", href: "#certifications" },
    { name: "Achievements", href: "#achievements" },
    { name: "Contact", href: "#contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="portfolio-navbar fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* LOGO */}
        <a
          href="#home"
          className="portfolio-logo flex items-center gap-3"
          onClick={closeMenu}
        >
          {scrolled && (
            <img
              src="/hero.png"
              alt="Rathika"
              className="w-10 h-10 rounded-full object-cover border-2 border-pink-400 shadow-md"
            />
          )}

          <span>
            Rathika<span className="portfolio-logo-dot">.</span>
          </span>
        </a>

        {/* DESKTOP EXPLORE BUTTON */}
        <div className="explore-nav-container">
          <button
            type="button"
            className="explore-nav-button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="desktop-navigation"
          >
            Explore
            <span className={`explore-chevron ${menuOpen ? "explore-chevron-open" : ""}`}>
              ⌄
            </span>
          </button>

          {/* DESKTOP DROPDOWN */}
          <div
            id="desktop-navigation"
            className={`explore-dropdown ${menuOpen ? "explore-dropdown-open" : ""}`}
          >
            <p className="explore-dropdown-heading">
              EXPLORE MY PORTFOLIO
            </p>

            <ul>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} onClick={closeMenu}>
                    {link.name}
                    <span>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      <div
        id="mobile-navigation"
        className={`mobile-nav-dropdown ${menuOpen ? "mobile-nav-open" : ""}`}
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} onClick={closeMenu}>
                {link.name}
                <span>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
