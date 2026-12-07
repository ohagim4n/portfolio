interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  statusNote?: string;
}

const PROJECTS: Project[] = [
  {
    id: "velvet-times",
    title: "VELVET TIMES — Watch E-Commerce Web Application",
    description:
      "Developed and deployed a full-stack e-commerce web application for browsing and ordering watches using Django and SQLite. Implemented user authentication, profile management, product search, category-based collections, and a dynamic shopping cart with order tracking, deployed on Render with Gunicorn and WhiteNoise.",
    tags: ["Django", "SQLite", "Gunicorn", "WhiteNoise"],
    liveUrl: "https://velvet-times.onrender.com/",
  },
  {
    id: "hospital-management-system",
    title: "Hospital Management System",
    description:
      "Full-stack system with a React frontend and Django backend featuring appointment booking, doctor panel, patient dashboard, and pharmacy/billing modules. Built role-based authentication (admin, doctors, patients) with REST APIs tested in Postman, and resolved a critical foreign key data mapping bug.",
    tags: ["React", "Django", "SQLite", "Django ORM"],
    liveUrl: "https://hmsreact-8ng05fddb-ohagim4n.vercel.app/",
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="animate-on-scroll dark-card group flex flex-col justify-between p-6 sm:p-7 rounded-2xl">
      <div>
        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#fafafa] group-hover:text-[#e9d5ff] transition-colors mb-3">
          {project.title}
        </h3>
        <p className="text-sm text-[#b4b4c4] leading-relaxed mb-5">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#8b5cf6]/10 border border-[#a855f7]/25 text-[#c084fc]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-5 pt-3 border-t border-[#a855f7]/15 text-sm font-medium min-h-[56px]">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link group/link inline-flex items-center gap-1.5 min-h-[44px] text-[#c084fc] hover:text-[#fafafa] transition-colors"
            >
              <span>Live Demo</span>
              <span
                className="inline-block transition-transform duration-200 group-hover/link:translate-x-1"
                aria-hidden="true"
              >
                &rarr;
              </span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link group/link inline-flex items-center gap-1 min-h-[44px] text-[#b4b4c4] hover:text-[#fafafa] transition-colors"
            >
              <span>Source Code</span>
              <span
                className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 text-xs"
                aria-hidden="true"
              >
                &#8599;
              </span>
            </a>
          )}
          {!project.liveUrl && !project.sourceUrl && project.statusNote && (
            <span className="inline-flex items-center gap-2 min-h-[44px] font-mono text-xs text-[#8b8ba3]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#a855f7]/70"
                aria-hidden="true"
              ></span>
              {project.statusNote}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-t border-[#a855f7]/15"
    >
      <div className="max-w-5xl mx-auto safe-px">
        <div className="mb-10 sm:mb-12 space-y-3 animate-on-scroll">
          <p className="font-mono text-[0.95rem] sm:text-base font-extrabold tracking-[0.18em] uppercase text-[#c084fc]">
            PROJECTS
          </p>
          <h2 className="font-display fluid-section-title font-extrabold text-[#fafafa]">
            Selected Work
          </h2>
          <p className="text-sm sm:text-base text-[#b4b4c4] max-w-xl">
            A collection of web applications designed and built with modern
            stacks, responsive layouts, and clean user experiences.
          </p>
        </div>

        {/* 2-Column Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
