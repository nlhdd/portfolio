export default function Footer({ t }) {
  return (
    <footer id="contact" className="border-t border-rule px-6 pt-12 pb-20 text-center md:px-14">
      <p className="mb-10 font-pixel text-xs leading-loose text-muted">
        {t.footer.thanks}
        <br />
        {t.footer.made}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href="mailto:ndd@etik.com"
          className="rounded-full bg-ink px-7 py-3.5 font-pixel text-sm text-paper transition-colors hover:bg-denim"
        >
          {t.footer.write}
        </a>
        <a
          href="https://www.linkedin.com/in/nastassja-d-183742289/"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-ink px-7 py-3.5 font-pixel text-sm transition-colors hover:border-denim hover:text-denim"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/nlhdd"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-ink px-7 py-3.5 font-pixel text-sm text-paper transition-colors hover:bg-denim"
        >
          GitHub
        </a>
      </div>

      <p className="mt-16 text-xs leading-relaxed text-muted">
        {t.footer.credit}{" "}
        <a
          href="https://jazzybee.itch.io/sdvcharactercreator"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-denim"
        >
          Stardew Valley Character Creator
        </a>{" "}
        {t.footer.creditMid}{" "}
        <a
          href="https://www.flaticon.com/fr/icone-gratuite/ecouteurs_12065311"
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-denim"
        >
          Flaticon
        </a>
        <br />
        Paris · 2026
      </p>
    </footer>
  )
}