import mju from "../assets/mju.webp"
import pastelsky from "../assets/pastelsky.webp"
import pastelflower from "../assets/pastelflower.webp"
import perfume from "../assets/perfume.webp"
import caixa from "../assets/caixa.webp"
import alps from "../assets/alps.webp"
import london from "../assets/london.webp"

const objects = [

	{
  src: alps,
  alt: "Les Alpes depuis le hublot, en polaroid",
  place: "left-[5%] top-[10%]",
  size: "w-32",
  tilt: "-rotate-12",
},
	{
  src: london,
  alt: "Les Alpes depuis le hublot, en polaroid",
  place: "left-[11%] top-[18%]",
  size: "w-32",
  tilt: "rotate-12",
},

  {
    src: mju,
    alt: "Mon appareil photo argentique Olympus mju-II",
    place: "left-[5%] bottom-[12%]",
    size: "w-44",
    tilt: "-rotate-8",
  },
	{
    src: pastelflower,
    alt: "Hortensia",
    place: "right-[13%] bottom-[12%]",
    size: "w-30",
    tilt: "-rotate-6",
  },
	{
    src: pastelsky,
    alt: "Un coucher de soleil que j'ai peint au pastel",
    place: "right-[12%] bottom-[5%]",
    size: "w-20",
    tilt: "rotate-6",
  },
  {
    src: caixa,
    alt: "Ma caixa, le tambour que je joue",
    place: "right-[26%] top-[8%]",
    size: "w-32",
    tilt: "rotate-12",
  },
  {
    src: perfume,
    alt: "Le Parfum de Patrick Süskind, mon exemplaire",
    place: "right-[5%] top-[20%]",
    size: "w-32",
    tilt: "rotate-3",
  },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden flex flex-col items-center justify-center gap-6">

      {objects.map((object) => (
        <img
          key={object.alt}
          src={object.src}
          alt={object.alt}
          className={`absolute hidden md:block ${object.place} ${object.size} ${object.tilt} drop-shadow-xl transition-transform duration-300 ease-out hover:rotate-0 hover:scale-110 hover:-translate-y-2`}
        />
      ))}
				
      <h1 className="font-display font-light text-4xl md:text-7xl lg:text-6xl text-center text-denim px-6">
        Nastassja
      </h1>
			<h1 className="font-display font-light text-4xl md:text-7xl lg:text-7xl text-center text-ink px-6">
        Dumontet-Demarcy
      </h1>

      <p className="font-pixel text-base tracking-wider text-muted">
        développeuse full stack
      </p>

      <a
        href="#about"
        className="absolute bottom-10 font-pixel text-base text-muted animate-bounce"
      >
        ↓ scroll
      </a>

    </section>
  )
}