const SKILLS = ["Python", "HTML", "CSS", "React", "JavaScript"];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-t border-[#a855f7]/15"
    >
      <div className="max-w-5xl mx-auto safe-px">
        <div className="mb-9 sm:mb-10 space-y-3 animate-on-scroll">
          <p className="font-mono text-[0.95rem] sm:text-base font-extrabold tracking-[0.18em] uppercase text-[#c084fc]">
            SKILLS
          </p>
          <h2 className="font-display fluid-section-title font-extrabold text-[#fafafa]">
            Technologies &amp; Tools
          </h2>
          <p className="text-sm sm:text-base text-[#b4b4c4]">
            Core technologies and workflows I use to build responsive, modern
            web applications.
          </p>
        </div>

        {/* Flex-Wrap Skill Pills */}
        <div className="animate-on-scroll flex flex-wrap gap-2.5 sm:gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="skill-pill px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-[#d4d4e3] cursor-default"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
