"use client";

import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");

    function updateScrollUI() {
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        docHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100))
          : 0;

      setScrollProgress(progress);
      setIsScrolled(scrollTop > 16);

      let activeId = "home";
      if (
        window.innerHeight + scrollTop >=
          document.documentElement.scrollHeight - 4 &&
        sections.length > 0
      ) {
        activeId = sections[sections.length - 1].getAttribute("id") || "home";
      } else {
        sections.forEach((section) => {
          if (scrollTop >= section.offsetTop - 140) {
            activeId = section.getAttribute("id") || "";
          }
        });
      }

      setActiveSection(activeId);
    }

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    return () => {
      window.removeEventListener("scroll", updateScrollUI);
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        mobileMenuBtnRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Top Purple-to-Indigo Scroll Progress Bar (z-index: 1002) */}
      <div
        id="scrollProgress"
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress)}
        style={{ width: `${scrollProgress}%` }}
      ></div>

      {/* =========================================================
           1. FIXED FROSTED GLASS NAVBAR (z-index: 1000)
      ========================================================== */}
      <header id="navbar" className={isScrolled ? "is-scrolled" : ""}>
        <div className="max-w-5xl mx-auto safe-px">
          <div className="flex items-center justify-between h-16">
            {/* Brand Logo (No dot after Pranav) */}
            <a
              href="#home"
              className="inline-flex items-center min-h-[44px] px-3 rounded-lg font-display text-lg sm:text-xl font-bold tracking-tight text-[#fafafa] hover:text-[#ffffff]"
            >
              Pranav
            </a>

            {/* Desktop Navigation Links */}
            <nav
              className="hidden md:flex items-center gap-2 lg:gap-3"
              aria-label="Primary Navigation"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-section={item.id}
                  className={`nav-link${
                    activeSection === item.id ? " active" : ""
                  } inline-flex items-center min-h-[44px] px-3.5 py-1.5 rounded-lg text-sm font-medium text-[#b4b4c4]`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Mobile Hamburger Button (>= 44px Tap Target) */}
            <button
              ref={mobileMenuBtnRef}
              id="mobileMenuBtn"
              type="button"
              aria-label="Toggle Menu"
              aria-expanded={isMobileMenuOpen ? "true" : "false"}
              aria-controls="mobileMenu"
              onClick={(e) => {
                e.stopPropagation();
                setIsMobileMenuOpen((prev) => !prev);
              }}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#b4b4c4] hover:text-[#ffffff] hover:bg-[#d4d4d8]/15 active:scale-95"
            >
              <svg
                id="menuIconOpen"
                className={`w-5 h-5${isMobileMenuOpen ? " hidden" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16M4 12h16M4 17h16"
                ></path>
              </svg>
              <svg
                id="menuIconClose"
                className={`w-5 h-5${isMobileMenuOpen ? "" : " hidden"}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Backdrop (Hidden by Default) */}
      <div
        id="mobileBackdrop"
        className={`md:hidden${isMobileMenuOpen ? " is-open" : ""}`}
        aria-hidden="true"
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Mobile Navigation Drawer Below Navbar (Hidden by Default) */}
      <nav
        id="mobileMenu"
        className={`md:hidden${isMobileMenuOpen ? " is-open" : ""}`}
        aria-label="Mobile Navigation"
      >
        <div className="safe-px py-4 space-y-1.5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section={item.id}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`mobile-link${
                activeSection === item.id ? " active" : ""
              } flex items-center min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium text-[#b4b4c4]`}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
