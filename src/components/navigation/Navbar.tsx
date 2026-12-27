import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, Moon, Sun, X } from "lucide-react";

import { useTheme } from "../shared/ThemeProvider";

const navigationLinks = [
  { label: "HOME", path: "/", end: true },
  { label: "WORKS", path: "/works", end: false },
  { label: "ABOUT", path: "/about", end: true },
  { label: "CONTACT", path: "/contact", end: true },
];

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed right-0 top-0 z-50 w-full px-5 py-5 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-6">
        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              className={({ isActive }) =>
                `text-xs font-bold tracking-[0.15em] transition-colors ${
                  isActive
                    ? "text-[var(--color-text)] underline underline-offset-8"
                    : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] transition-colors hover:bg-[var(--color-surface)]"
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] md:hidden"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute right-5 top-20 flex min-w-48 flex-col border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-xl sm:right-8 md:hidden"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.end}
              onClick={closeMenu}
              className={({ isActive }) =>
                `py-3 text-sm font-bold tracking-widest ${
                  isActive
                    ? "text-[var(--color-text)]"
                    : "text-[var(--color-muted)]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;
