import { projects } from "../data/projects"

export default function Projects({ t, lang }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 pt-24 pb-10 md:px-14">

      <h2 className="mb-14 font-pixel text-base tracking-widest text-muted">
        {t.projects.title}
      </h2>

      <div className="bg-paper px-6 py-4 shadow-[0_2px_20px_rgba(60,45,20,0.08)] md:px-10">
        <ul className="border-b border-rule">
          {projects.map((project, index) => (
            <li key={project.id}>
              <a
                href={project.demo || project.url}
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
                    {project.inProgress && (
                      <span className="ml-3 align-middle rounded-full border border-denim px-2 py-0.5 font-mono text-xs uppercase tracking-wider text-denim">
                        {t.projects.inProgress}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block text-base text-muted">
                    {project.description[lang]}
                  </span>
                </span>

                <span className="font-mono text-sm text-muted">
                  {project.tech.join(" · ")}
                </span>

                {project.demo && (
                  <span className="rounded-full bg-denim px-2.5 py-0.5 font-mono text-xs uppercase tracking-wider text-paper">
                    demo
                  </span>
                )}

                <span className="font-mono text-lg transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}