import { projects } from "../data/projects"

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 pt-24 pb-10 md:px-14">

      <h2 className="mb-14 font-pixel text-base tracking-widest text-muted">
        MES PROJETS
      </h2>

      <ul className="border-b border-rule">
        {projects.map((project, index) => (
          <li key={project.id}>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-rule py-7 transition-colors hover:text-denim"
            >
              <span className="w-8 font-mono text-sm text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="flex-[1_1_18rem]">
                <span className="block font-display text-xl">
                  {project.title}
                  {project.status && (
                    <span className="ml-3 align-middle rounded-full border border-denim px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-denim">
                      {project.status}
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-base text-muted">
                  {project.description}
                </span>
              </span>

              <span className="font-mono text-sm text-muted">
                {project.tech.join(" · ")}
              </span>

              <span className="font-mono text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}