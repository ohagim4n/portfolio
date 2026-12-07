"use client";

import { useEffect, useRef, useState } from "react";
import { useCopyToast } from "./CopyToastProvider";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useCopyToast();

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopyEmail() {
    const email = "ckpranav315@gmail.com";
    let didCopy = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setCopied(true);
      showToast();

      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 border-t border-[#a855f7]/15"
    >
      <div className="max-w-5xl mx-auto safe-px">
        <div className="mb-10 sm:mb-12 space-y-3 max-w-xl animate-on-scroll">
          <p className="font-mono text-[0.95rem] sm:text-base font-extrabold tracking-[0.18em] uppercase text-[#c084fc]">
            CONTACT
          </p>
          <h2 className="font-display fluid-section-title font-extrabold text-[#fafafa]">
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base text-[#b4b4c4]">
            Have a project in mind or looking for a web developer? Reach out
            directly using any of the details below.
          </p>
        </div>

        {/* 3-Column Box/Card Layout (No Contact Form) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* Box 1: Email + Copy Button */}
          <div className="animate-on-scroll dark-card p-6 rounded-2xl flex flex-col justify-between gap-5 min-w-0">
            <div className="space-y-4 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#6366f1]/15 border border-[#a855f7]/30 flex items-center justify-center text-[#c084fc]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  ></path>
                </svg>
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#b4b4c4] mb-1.5">
                  Email
                </p>
                <a
                  href="mailto:ckpranav315@gmail.com"
                  className="inline-block py-1 text-sm sm:text-[0.95rem] font-medium text-[#fafafa] hover:text-[#c084fc] transition-colors [overflow-wrap:anywhere]"
                >
                  ckpranav315@gmail.com
                </a>
              </div>
            </div>
            <div>
              <button
                id="copyEmailBtn"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#07070c] hover:bg-[#8b5cf6]/15 active:scale-95 border border-[#a855f7]/25 hover:border-[#a855f7]/70 text-xs font-medium text-[#e4e4ef] hover:text-[#fafafa] transition-all focus:outline-none focus:ring-0 focus-visible:ring-0"
              >
                <svg
                  id="copyIcon"
                  className={`w-4 h-4 text-[#c084fc]${copied ? " hidden" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  ></path>
                </svg>
                <svg
                  id="checkIcon"
                  className={`w-4 h-4 text-emerald-400${
                    copied ? "" : " hidden"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
                <span id="copyEmailText">{copied ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Box 2: Phone */}
          <div className="animate-on-scroll dark-card p-6 rounded-2xl flex flex-col justify-between gap-5 min-w-0">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#6366f1]/15 border border-[#a855f7]/30 flex items-center justify-center text-[#c084fc]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  ></path>
                </svg>
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#b4b4c4] mb-1.5">
                  Phone
                </p>
                <a
                  href="tel:+918943315314"
                  className="inline-flex items-center min-h-[44px] text-sm sm:text-[0.95rem] font-medium text-[#fafafa] hover:text-[#c084fc] transition-colors"
                >
                  +91 8943315314
                </a>
              </div>
            </div>
            <p className="font-mono text-[11px] text-[#8b8ba3]">
              Call or WhatsApp
            </p>
          </div>

          {/* Box 3: Location */}
          <div className="animate-on-scroll dark-card p-6 rounded-2xl flex flex-col justify-between gap-5 min-w-0">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#6366f1]/15 border border-[#a855f7]/30 flex items-center justify-center text-[#c084fc]">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                </svg>
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-[#b4b4c4] mb-1.5">
                  Location
                </p>
                <p className="py-1 text-sm sm:text-[0.95rem] font-medium text-[#fafafa]">
                  Malappuram, Kerala, India
                </p>
              </div>
            </div>
            <p className="font-mono text-[11px] text-[#8b8ba3]">
              Remote &amp; On-site
            </p>
          </div>
        </div>

        {/* GitHub & LinkedIn Pill Links Below the 3 Contact Cards */}
        <div className="animate-on-scroll mt-9 sm:mt-10 pt-8 border-t border-[#a855f7]/15 flex flex-wrap items-center gap-3.5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#11111a] hover:bg-[#8b5cf6]/15 active:scale-95 border border-[#a855f7]/20 hover:border-[#a855f7]/70 text-sm font-medium text-[#e4e4ef] hover:text-[#fafafa] transition-all hover:-translate-y-0.5"
          >
            <svg
              className="w-4 h-4 text-[#c084fc]"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              ></path>
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/pranav-ck-6a7108353"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-full bg-[#11111a] hover:bg-[#8b5cf6]/15 active:scale-95 border border-[#a855f7]/20 hover:border-[#a855f7]/70 text-sm font-medium text-[#e4e4ef] hover:text-[#fafafa] transition-all hover:-translate-y-0.5"
          >
            <svg
              className="w-4 h-4 text-[#c084fc]"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"></path>
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
