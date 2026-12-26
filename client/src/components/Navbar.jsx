import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, FileText } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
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

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#F5F2EB]/10 bg-[#080809]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#080809]/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand Monogram & Name */}
        <Link
          to="/"
          onClick={(e) => {
            if (location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="font-display flex h-8 w-8 items-center justify-center border border-[#C8B89A]/45 text-xs tracking-[0.18em] text-[#F5F2EB] transition-colors group-hover:border-[#C8B89A] group-hover:text-[#C8B89A]">
            {portfolioConfig.identity.initials}
          </span>
          <span className="font-display hidden text-xs tracking-[0.22em] text-[#F5F2EB] sm:inline">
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
              className="text-xs tracking-[0.12em] text-[#9A9892] uppercase transition-colors hover:text-[#F5F2EB] focus-visible:text-[#C8B89A] focus-visible:outline-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions: Live Status + Resume Shortcut + Mobile Toggle */}
        <div className="flex items-center gap-3">
          {portfolioConfig.identity.availability.isAvailable && (
            <div
              className="hidden items-center gap-2 border border-[#F5F2EB]/10 bg-[#101012] px-2.5 py-1 xl:flex"
              title={portfolioConfig.identity.availability.label}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono-tech text-[10px] tracking-[0.1em] text-[#9A9892] uppercase">
                Available
              </span>
            </div>
          )}

          <Link
            to="/resume"
            className="inline-flex items-center gap-1.5 border border-[#C8B89A]/40 bg-[#121214] px-3 py-1.5 text-xs tracking-[0.12em] text-[#F5F2EB] uppercase transition-colors hover:border-[#C8B89A] hover:text-[#C8B89A]"
          >
            <FileText className="h-3.5 w-3.5 text-[#C8B89A]" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#F5F2EB]/15 text-[#F5F2EB] transition-colors hover:border-[#C8B89A] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F5F2EB]/10 bg-[#0B0B0D] px-5 py-5 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            {portfolioConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="border-b border-[#F5F2EB]/[0.06] py-2 text-xs tracking-[0.16em] text-[#9A9892] uppercase transition-colors hover:text-[#F5F2EB]"
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/resume"
              className="mt-1 inline-flex items-center gap-2 py-2 text-xs tracking-[0.16em] text-[#C8B89A] uppercase"
            >
              <FileText className="h-3.5 w-3.5" />
              View Resume Page
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
