import avatar from "../assets/avatar.png"

export default function About() {
  return (
   <section id="about" className="snap-start min-h-screen mx-auto max-w-6xl px-6 py-24 md:px-14">

      <h2 className="mb-14 font-pixel text-base tracking-widest text-muted">
        QUI SUIS-JE ?
      </h2>

      <div className="flex flex-wrap items-start gap-12">

        <div className="flex-[999_1_440px] max-w-2xl space-y-6">

          <p className="text-lg leading-relaxed text-justify hyphens-auto text-muted first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.75] first-letter:text-ink">
            Née à Paris dans les années 90, j'ai grandi avec l'envie de voyager
            et d'apprendre à chaque instant. Résultat : un master de recherche
            en études coréennes, une licence en Sciences Sociales, une année de thèse, de multiples allers-retours à Séoul pour
            étudier, puis à Dublin pour travailler.
          </p>

          <p className="text-lg leading-relaxed text-justify hyphens-auto text-muted">
            De retour en France, je me suis tournée vers le code, et c'est
            devenu une évidence : je peux créer, résoudre des problèmes et
            surtout apprendre encore et toujours.
          </p>

          <p className="text-lg leading-relaxed text-justify hyphens-auto text-muted">
            En dehors du code, je fais de la photographie argentique, des
            percussions, du pastel à l'huile. J'ai toujours mon casque sur FIP
            et un roman dans mon sac. Je m'essaie depuis peu à la danse
            classique, et je passe la plupart de mon temps à apprendre de
            nouvelles choses, découvrir de nouveaux hobbies ou relancer la même
            partie de The Witcher III.
          </p>

          <p
            lang="en"
            className="pt-1 text-base italic leading-relaxed text-justify hyphens-auto text-muted"
          >
            PS: Oh and yes, of course, I speak English and I love speaking,
            hearing and reading it. Like a lot.
          </p>

        </div>

        <figure className="order-first md:order-none flex flex-1 basis-80 flex-col items-center gap-4">
          <img
            src={avatar}
            alt="Mon avatar en pixel art"
            className="w-52 [image-rendering:pixelated]"
          />
          <figcaption className="font-display text-2xl text-ink">
            Nas<span className="text-muted">tassja</span>
          </figcaption>
        </figure>

      </div>
    </section>
  )
}