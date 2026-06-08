// src/pages/PersonPage.jsx
import { Link, useParams } from "react-router-dom";
import GlobalSearch from "../components/GlobalSearch";
import { useFetch } from "../hooks/useFetch";
import { api } from "../utils/api";
import { posterUrl, getTitle, getYear } from "../utils/tmdb";

const imageBase = "https://image.tmdb.org/t/p";

export default function PersonPage() {
  const { id } = useParams();
  const { data: person, loading, error } = useFetch(() => api.getPersonDetails(id), [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#030509] text-white">
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-violet-400" />
        </div>
      </main>
    );
  }

  if (error || !person) {
    return (
      <main className="min-h-screen bg-[#030509] px-5 py-8 text-white">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-8">
          <h1 className="text-3xl font-black">Person not found</h1>
          <Link className="mt-6 inline-flex rounded-full bg-violet-600 px-5 py-3 text-sm font-bold transition hover:bg-violet-500" to="/">Back home</Link>
        </div>
      </main>
    );
  }

  const knownFor = person.combined_credits?.cast
    ?.filter((c) => c.poster_path)
    .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
    .slice(0, 12) ?? [];

  return (
    <main className="min-h-screen bg-[#030509] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgba(124,58,237,0.16),transparent_28%),linear-gradient(180deg,#05060a_0%,#020306_56%,#050608_100%)]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/75 px-5 py-4 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6">
          <Link className="flex items-center gap-3" to="/">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-xl font-black shadow-lg">P</div>
            <span className="text-xl font-black tracking-wide sm:text-2xl">POPVERSE</span>
          </Link>
          <GlobalSearch />
        </div>
      </nav>

      <div className="mx-auto max-w-[1400px] px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row">
          <div className="w-48 shrink-0 sm:w-56">
            {person.profile_path ? (
              <img alt={person.name} className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl" src={`${imageBase}/w342${person.profile_path}`} />
            ) : (
              <div className="grid aspect-[2/3] w-full place-items-center rounded-2xl border border-white/10 bg-zinc-900 text-zinc-500">No photo</div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-black uppercase tracking-[0.22em] text-violet-400">Person</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">{person.name}</h1>
            {person.known_for_department && (
              <p className="mt-2 text-zinc-400">{person.known_for_department}</p>
            )}
            {person.birthday && (
              <p className="mt-4 text-sm text-zinc-500">
                Born: {new Date(person.birthday).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                {person.place_of_birth && ` · ${person.place_of_birth}`}
              </p>
            )}
            {person.biography && (
              <p className="mt-6 max-w-3xl text-base leading-8 text-zinc-300 line-clamp-6">{person.biography}</p>
            )}
          </div>
        </div>

        {knownFor.length > 0 && (
          <section className="mt-16 border-t border-white/10 pt-12">
            <h2 className="mb-8 text-3xl font-black">Known For</h2>
            <div className="-mx-5 flex gap-5 overflow-x-auto px-5 pb-4">
              {knownFor.map((credit) => (
                <Link
                  to={credit.media_type === "movie" ? `/cinema/${credit.id}` : `/tv/${credit.id}`}
                  className="group w-[150px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 transition hover:-translate-y-1 hover:border-violet-400/50"
                  key={`${credit.media_type}-${credit.id}`}
                >
                  <img alt="" className="aspect-[2/3] w-full object-cover transition duration-500 group-hover:scale-105" src={posterUrl(credit.poster_path)} />
                  <div className="p-3">
                    <p className="truncate text-xs font-black">{getTitle(credit)}</p>
                    <p className="mt-1 text-xs text-zinc-500">{getYear(credit)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
