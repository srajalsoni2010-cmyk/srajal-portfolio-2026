import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { portfolioConfig } from '../data/portfolioConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');

    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  const isLight = theme === 'light';

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 backdrop-blur-md ${
        scrolled
          ? 'border-b border-[var(--border-subtle)] bg-[var(--bg-nav-scrolled)]'
          : 'border-b border-transparent bg-[var(--bg-nav)]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
        {/* Brand Monogram & Name */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <span className="font-display flex h-8 w-8 items-center justify-center border border-[var(--accent-border)] text-xs tracking-[0.18em] text-[var(--text-primary)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
            {portfolioConfig.identity.initials}
          </span>
          <span className="font-display hidden text-xs tracking-[0.22em] text-[var(--text-primary)] sm:inline">
            {portfolioConfig.identity.name}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {portfolioConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs tracking-[0.12em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-heading)] focus-visible:text-[var(--accent)] focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Availability + Theme Toggle + Resume Shortcut + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {portfolioConfig.identity.availability.isAvailable && (
            <div
              className="hidden items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 xl:flex"
              title={portfolioConfig.identity.availability.label}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[var(--text-secondary)] uppercase">
                Available
              </span>
            </div>
          )}

          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-pressed={isLight}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className="inline-flex h-8 items-center justify-center gap-1.5 border border-[var(--border-card)] bg-[var(--bg-surface)] px-2.5 text-[11px] tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:border-[var(--accent)] focus-visible:outline-none"
          >
            {isLight ? (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <Link
            to="/resume"
            className="inline-flex h-8 items-center gap-1.5 border border-[var(--accent-border)] bg-[var(--bg-surface)] px-2.5 text-xs tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-3"
          >
            <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-drawer)] px-5 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {portfolioConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="border-b border-[var(--border-subtle)] py-2 text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--text-heading)]"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/resume"
              className="mt-1 inline-flex items-center gap-2 py-2 text-xs tracking-[0.16em] text-[var(--accent)] uppercase"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              View Resume Page
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
