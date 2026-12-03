export default function HeroSection() {
  return (
    <section
      id="home"
      className="pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32"
    >
      <div className="max-w-5xl mx-auto safe-px">
        <div className="max-w-3xl space-y-6">
          {/* Availability Pill Badge with Pulsing Purple Dot */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#11111a]/90 border border-[#a855f7]/25 shadow-[0_0_24px_-10px_rgba(139,92,246,0.55)] max-w-full">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c084fc] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#a855f7]"></span>
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-wide text-[#d4d4e6] truncate">
              Available for work &middot; Kerala, India
            </span>
          </div>

          {/* Main H1 Heading (No dot after Pranav) */}
          <h1 className="font-display fluid-hero-title font-bold text-[#fafafa]">
            Hi, I&apos;m <span className="gradient-name">Pranav</span>
          </h1>

          {/* Subtitle */}
          <p className="fluid-hero-sub text-[#b4b4c4] max-w-2xl">
            Web Developer crafting fast, responsive, and modern web experiences
            with clean code and thoughtful design.
          </p>

          {/* Action CTA Buttons (Full-Width Stacked on <= 480px) */}
          <div className="flex flex-col min-[481px]:flex-row min-[481px]:flex-wrap items-stretch min-[481px]:items-center gap-3.5 sm:gap-4 pt-2">
            <a
              href="#projects"
              className="btn-primary-gradient group inline-flex items-center justify-center gap-2 w-full min-[481px]:w-auto min-h-[48px] px-6 py-3.5 rounded-xl text-[#fafafa] text-sm font-semibold active:scale-[0.98]"
            >
              <span>View Projects</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                ></path>
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center w-full min-[481px]:w-auto min-h-[48px] px-6 py-3.5 rounded-xl bg-[#11111a] hover:bg-[#17162a] active:scale-[0.98] text-[#fafafa] border border-[#a855f7]/25 hover:border-[#a855f7]/70 hover:shadow-[0_10px_28px_-12px_rgba(139,92,246,0.55)] text-sm font-medium transition-all duration-300 hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
