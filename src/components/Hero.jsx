import mju from "../assets/mju.webp"
import pastelsky from "../assets/pastelsky.webp"
import pastelflower from "../assets/pastelflower.webp"
import perfume from "../assets/perfume.webp"
import ereader from "../assets/ereader.webp"
import alps from "../assets/alps.webp"
import london from "../assets/london.webp"

const objects = [
  {
    id: "alps",
    src: alps,
    alt: "Les Alpes depuis le hublot",
    place: "left-[5%] top-[10%]",
    size: "w-32",
    tilt: "-rotate-12",
  },
  {
    id: "london",
    src: london,
    alt: "Big Ben au coucher du soleil",
    place: "left-[11%] top-[20%]",
    size: "w-32",
    tilt: "rotate-12",
  },
  {
    id: "mju",
    src: mju,
    alt: "Mon Olympus mju-II",
    place: "left-[5%] bottom-[12%]",
    size: "w-44",
    tilt: "-rotate-[8deg]",
  },
  {
    id: "ereader",
    src: ereader,
    alt: "Ma tiny liseuse",
    place: "right-[15%] top-[12%]",
    size: "w-26",
    tilt: "rotate-6",
  },
  {
    id: "pastelflower",
    src: pastelflower,
    alt: "Hortensia",
    place: "right-[13%] bottom-[12%]",
    size: "w-30",
    tilt: "-rotate-6",
  },
  {
    id: "pastelsky",
    src: pastelsky,
    alt: "Un coucher de soleil",
    place: "right-[12%] bottom-[5%]",
    size: "w-20",
    tilt: "rotate-6",
  },
  {
    id: "perfume",
    src: perfume,
    alt: "Le Parfum de Patrick Süskind",
    place: "right-[5%] top-[20%]",
    size: "w-35",
    tilt: "rotate-3",
  },
]

export default function Hero({ t }) {
  return (
    <section
      id="accueil"
      className="snap-start relative flex min-h-screen flex-col items-center justify-center gap-6 overflow-hidden"
    >
      {objects.map((object) => (
        <img
          key={object.id}
          src={object.src}
          alt={object.alt}
          className={`absolute hidden lg:block ${object.place} ${object.size} ${object.tilt} drop-shadow-xl transition-transform duration-300 ease-out hover:z-30 hover:-translate-y-2 hover:rotate-0 hover:scale-110`}
        />
      ))}

      <h1 className="relative z-20 px-6 text-center font-display font-light">
        <span className="block text-3xl text-denim sm:text-4xl md:text-5xl xl:text-6xl">
          Nastassja
        </span>
        <span className="block text-3xl text-ink sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
          Dumontet-Demarcy
        </span>
      </h1>

      <p className="font-pixel text-base tracking-wider text-muted">
        {t.hero.role}
      </p>

      <img
        src={ereader}
        alt="Ereader"
        className="w-24 -rotate-6 drop-shadow-xl lg:hidden"
      />

      <a
        href="#about"
        className="absolute bottom-10 font-pixel text-base text-muted animate-bounce"
      >
        {t.hero.scroll}
      </a>
    </section>
  )
}