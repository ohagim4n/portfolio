export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 border-t border-[#a855f7]/15">
      <div className="max-w-5xl mx-auto safe-px">
        <div className="max-w-2xl space-y-5 animate-on-scroll">
          <p className="font-mono text-[0.95rem] sm:text-base font-extrabold tracking-[0.18em] uppercase text-[#c084fc]">
            ABOUT
          </p>
          <h2 className="font-display fluid-section-title font-extrabold text-[#fafafa]">
            Building for the modern web
          </h2>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-[#b4b4c4] leading-relaxed">
            I&apos;m Pranav, a Web Developer based in Malappuram, Kerala,
            focused on building fast, accessible, and responsive websites and
            web applications. I care deeply about writing clean frontend
            architecture and crafting modern user interfaces that feel effortless
            on both mobile phones and desktop screens.
          </p>
          <p className="text-[0.95rem] sm:text-[1.05rem] text-[#b4b4c4] leading-relaxed">
            From interactive React and Next.js frontends to reliable Node.js
            APIs, I enjoy turning ideas into polished digital products with
            strong performance, maintainable code, and thoughtful attention to
            detail.
          </p>
        </div>
      </div>
    </section>
  );
}
