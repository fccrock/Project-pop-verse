// src/pages/HomePage.jsx
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const categories = [
  {
    title: "Cinema",
    label: "Movies / Anime / Series",
    mark: "C",
    markClass: "bg-rose-500 text-white shadow-rose-500/30",
    borderClass: "border-rose-500/35 hover:border-rose-400/70",
    glowClass: "from-rose-950/70",
    image: "https://image.tmdb.org/t/p/original/pbrkL804c8yAv3zBZR4QPEafpAR.jpg",
    imageClass: "object-center",
    picks: ["Interstellar", "Frieren", "Dark"],
    posters: [
      "https://image.tmdb.org/t/p/w185/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      "https://image.tmdb.org/t/p/w185/d8eU4t5tYw7l6u6sJ6p8eQ7jC7M.jpg",
      "https://image.tmdb.org/t/p/w185/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    ],
    href: "/cinema",
  },
  {
    title: "Games",
    label: "All genres / Top picks / New releases",
    mark: "G",
    markClass: "bg-emerald-400 text-black shadow-emerald-400/30",
    borderClass: "border-emerald-400/35 hover:border-emerald-300/70",
    glowClass: "from-emerald-950/70",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/library_hero.jpg",
    imageClass: "object-center",
    picks: ["Elden Ring", "Grand Theft Auto VI", "Hades"],
    posters: [
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/capsule_184x69.jpg",
      "https://media-rockstargames-com.akamaized.net/mfe6/prod/__common/img/b1dcbcead2b1dbe5ef6f2417d4e77d6f.jpg",
      "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/capsule_184x69.jpg",
    ],
    href: "#",
  },
  {
    title: "Music",
    label: "Songs / Albums / Artists",
    mark: "M",
    markClass: "bg-violet-500 text-white shadow-violet-500/30",
    borderClass: "border-violet-500/35 hover:border-violet-400/70",
    glowClass: "from-violet-950/75",
    image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageClass: "object-[center_45%]",
    picks: ["Kendrick Lamar", "Billie Eilish", "The Weeknd"],
    posters: [
      "https://images.pexels.com/photos/167636/pexels-photo-167636.jpeg?auto=compress&cs=tinysrgb&w=240",
      "https://images.pexels.com/photos/164879/pexels-photo-164879.jpeg?auto=compress&cs=tinysrgb&w=240",
      "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=240",
    ],
    href: "#",
  },
  {
    title: "Books",
    label: "Books / Comics / Novels / Manga",
    mark: "B",
    markClass: "bg-yellow-400 text-black shadow-yellow-400/30",
    borderClass: "border-yellow-400/35 hover:border-yellow-300/70",
    glowClass: "from-yellow-950/75",
    image: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg?auto=compress&cs=tinysrgb&w=1400",
    imageClass: "object-[center_55%]",
    picks: ["Berserk", "Dune", "Saga"],
    posters: [
      "https://image.tmdb.org/t/p/w185/9K4QqQZg4TVXcxBGDiVY4Aey3Rn.jpg",
      "https://image.tmdb.org/t/p/w185/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
      "https://images.pexels.com/photos/3747505/pexels-photo-3747505.jpeg?auto=compress&cs=tinysrgb&w=240",
    ],
    href: "#",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#030509] px-4 py-4 text-white sm:px-6 lg:px-8">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_16%_8%,rgba(124,58,237,0.22),transparent_26%),radial-gradient(circle_at_84%_22%,rgba(249,115,22,0.16),transparent_28%),linear-gradient(180deg,#05060b_0%,#020306_52%,#050608_100%)]" />

      <Navbar activePage="Home" accent="violet" />

      <section className="mx-auto mt-5 max-w-[1840px]">
        <div className="group relative min-h-[360px] overflow-hidden rounded-xl border border-white/10 bg-[#120c0a] shadow-2xl shadow-black/50 md:min-h-[410px]">
          <img
            alt="Dune Part Two"
            className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-[1.03]"
            src="https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/25" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_58%_38%,rgba(249,115,22,0.18),transparent_34%)]" />
          <div className="absolute right-16 top-1/2 hidden -translate-y-1/2 rounded-full bg-orange-500/20 px-16 py-16 blur-3xl lg:block" />

          <div className="relative flex min-h-[360px] flex-col justify-center px-7 py-10 sm:px-12 md:min-h-[410px] lg:px-20">
            <div className="mb-7 flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-zinc-100">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-orange-500 text-xs text-black">*</span>
              Featured this week
            </div>
            <div className="max-w-[520px]">
              <p className="text-6xl font-light uppercase tracking-[0.42em] text-white sm:text-7xl">Dune</p>
              <p className="mt-1 text-2xl font-light uppercase tracking-[0.52em] text-zinc-100 sm:text-3xl">Part Two</p>
              <p className="mt-6 max-w-sm text-base leading-7 text-zinc-200">
                The epic continues. Experience the saga of power, destiny and survival.
              </p>
              <button className="mt-7 rounded-lg bg-orange-600 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-950/50 transition hover:-translate-y-1 hover:bg-orange-500">
                Explore Now <span className="ml-4 text-lg leading-none">&gt;</span>
              </button>
            </div>
          </div>

          <div className="absolute bottom-9 right-10 hidden items-center gap-5 sm:flex">
            {[0, 1, 2, 3].map((item) => (
              <span className={`h-1.5 rounded-full ${item === 0 ? "w-4 bg-orange-500" : "w-4 bg-zinc-500"}`} key={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-[1840px]">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black text-violet-500">/</span>
              <h1 className="text-2xl font-black uppercase tracking-wide sm:text-3xl">Talk Of The Town</h1>
            </div>
            <p className="mt-1 text-base text-zinc-500">What's trending across pop culture this week</p>
          </div>
          <button className="hidden rounded-xl bg-white/[0.055] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:block">
            View all trending <span className="ml-4 text-lg leading-none">&gt;</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <Link
              to={category.href}
              className={`group relative min-h-[560px] overflow-hidden rounded-xl border bg-[#090b10] shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-2 ${category.borderClass}`}
              key={category.title}
            >
              <img
                alt=""
                className={`absolute inset-0 h-full w-full object-cover opacity-[0.78] saturate-125 brightness-75 transition duration-700 group-hover:scale-110 group-hover:brightness-90 ${category.imageClass}`}
                src={category.image}
              />
              <div className={`absolute inset-0 bg-gradient-to-b ${category.glowClass} via-black/45 to-black`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/25" />

              <div className="relative flex min-h-[560px] flex-col p-7">
                <div className="flex items-start gap-4">
                  <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg text-xl font-black shadow-lg ${category.markClass}`}>
                    {category.mark}
                  </div>
                  <div>
                    <h2 className="text-3xl font-black uppercase tracking-tight">{category.title}</h2>
                    <p className="mt-1 text-sm font-medium text-zinc-300">{category.label}</p>
                  </div>
                </div>

                <div className="mt-auto space-y-4">
                  {category.picks.map((pick, index) => (
                    <div className="flex items-center gap-4" key={pick}>
                      <img alt="" className="h-11 w-9 rounded object-cover ring-1 ring-white/10" src={category.posters[index]} />
                      <span className={`w-7 text-sm font-black ${index === 0 ? "text-emerald-300" : index === 1 ? "text-violet-300" : "text-yellow-300"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-white">{pick}</span>
                    </div>
                  ))}
                </div>

                <span aria-hidden="true" className="absolute bottom-6 right-6 grid h-12 w-12 place-items-center rounded-full bg-white/15 text-2xl text-white shadow-lg backdrop-blur transition group-hover:scale-110 group-hover:bg-white/25">
                  &gt;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1840px] items-center gap-8 py-9 text-center text-lg text-zinc-500">
        <span className="hidden h-px flex-1 bg-white/10 sm:block" />
        <p>
          <span className="px-3 text-4xl font-black text-violet-500">"</span>
          One place for everything you love.
          <span className="px-3 text-4xl font-black text-violet-500">"</span>
        </p>
        <span className="hidden h-px flex-1 bg-white/10 sm:block" />
      </footer>
    </main>
  );
}
