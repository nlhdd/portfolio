import avatar from "../assets/avatar.png"

export default function About({ t }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:px-14">

      <h2 className="mb-14 font-pixel text-base tracking-widest text-muted">
        {t.about.title}
      </h2>

      <div className="flex flex-wrap items-start gap-12">

        <div className="max-w-2xl flex-[999_1_440px] space-y-6">

          <p className="text-justify text-lg leading-relaxed text-muted hyphens-auto first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.75] first-letter:text-ink">
            {t.about.p1}
          </p>

          <p className="text-justify text-lg leading-relaxed text-muted hyphens-auto">
            {t.about.p2}
          </p>

          <p className="text-justify text-lg leading-relaxed text-muted hyphens-auto">
            {t.about.p3}
          </p>

          <p
            lang={t.about.psLang}
            className="pt-1 text-justify text-base italic leading-relaxed text-muted hyphens-auto"
          >
            {t.about.ps}
          </p>

        </div>

        <figure className="order-first flex flex-1 basis-80 flex-col items-center gap-4 md:order-none">
          <img
            src={avatar}
            alt="Mon avatar en pixel art"
            className="w-52 [image-rendering:pixelated]"
          />

        </figure>

      </div>
    </section>
  )
}