import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { NavLink } from "react-router";
import { Menu, Moon, Sun, X } from "lucide-react";

import { navigationLinks } from "../../data/navigation";
import { useTheme } from "../shared/useTheme";
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed right-0 top-0 z-50 w-full px-5 py-5 sm:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-6">
        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigationLinks.map((link, index) => (
            <motion.div
              key={link.path}
              initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: shouldReduceMotion ? 0 : 0.1 + index * 0.08,
              }}
            >
              <NavLink
                to={link.path}
                end={link.path === "/"}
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
            </motion.div>
          ))}
        </nav>

        {/* Theme Toggle */}
        <motion.button
          type="button"
          onClick={toggleTheme}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.08 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] transition-colors hover:bg-[var(--color-surface)]"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, rotate: -45, scale: 0.7 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, rotate: 45, scale: 0.7 }
              }
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 items-center justify-center border border-[var(--color-border)] md:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isMenuOpen ? "close" : "open"}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, rotate: -45 }
              }
              animate={{ opacity: 1, rotate: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, rotate: 45 }
              }
              transition={{ duration: 0.2 }}
              className="flex"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -10, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -10, scale: 0.97 }
            }
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute right-5 top-20 flex min-w-48 flex-col border border-[var(--color-border)] bg-[var(--color-bg)] p-5 shadow-xl sm:right-8 md:hidden"
          >
            {navigationLinks.map((link, index) => (
              <motion.div
                key={link.path}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.2,
                  delay: shouldReduceMotion ? 0 : index * 0.05,
                }}
              >
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-bold tracking-widest ${
                      isActive
                        ? "text-[var(--color-text)]"
                        : "text-[var(--color-muted)]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
