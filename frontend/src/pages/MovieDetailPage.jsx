// src/pages/MovieDetailPage.jsx
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import GlobalSearch from "../components/GlobalSearch";
import TrailerModal from "../components/TrailerModal";
import { useFetch } from "../hooks/useFetch";
import { api } from "../utils/api";
import { posterUrl, backdropUrl, minutesToRuntime } from "../utils/tmdb";

const imageBase = "https://image.tmdb.org/t/p";

function rating(v) { return v ? v.toFixed(1) : "NR"; }
function year(date) { return date?.slice(0, 4) ?? "TBA"; }

function getTrailer(videos) {
  const results = videos?.results ?? [];
  return (
    results.find((v) => v.site === "YouTube" && v.type === "Trailer" && v.official) ??
    results.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
    results.find((v) => v.site === "YouTube")
  );
}

function getProviders(movie) {
  const regionData = movie?.["watch/providers"]?.results;
  if (!regionData) return [];
  const us = regionData.US ?? regionData.GB ?? Object.values(regionData)[0];
  if (!us) return [];
  return [...(us.flatrate ?? []), ...(us.rent ?? []), ...(us.buy ?? [])].reduce((acc, p) => {
    if (!acc.find((x) => x.provider_id === p.provider_id)) acc.push(p);
    return acc;
  }, []).slice(0, 6);
}

function getBadges(movie) {
  const badges = [];
  if (movie?.genres) badges.push(...movie.genres.map((g) => g.name));
  if (movie?.runtime) badges.push(minutesToRuntime(movie.runtime));
  if (movie?.release_date) badges.push(year(movie.release_date));
  return badges.slice(0, 8);
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const { data: movie, loading, error } = useFetch(() => api.getMovieDetails(id), [id]);
  const [trailerOpen, setTrailerOpen] = useState(false);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#030509] text-white">
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-rose-400" />
        </div>
      </main>
    );
  }

  if (error || !movie) {
    return (
      <main className="min-h-screen bg-[#030509] px-5 py-8 text-white">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-8">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-rose-400">Cinema</p>
          <h1 className="mt-3 text-3xl font-black">Movie unavailable</h1>
          <p className="mt-3 text-zinc-400">{error ?? "Movie not found."}</p>
          <Link className="mt-6 inline-flex rounded-full bg-rose-600 px-5 py-3 text-sm font-bold transition hover:bg-rose-500" to="/cinema">
            Back to cinema
          </Link>
        </div>
      </main>
    );
  }

  const trailer = getTrailer(movie.videos);
  const providers = getProviders(movie);
  const cast = movie.credits?.cast.slice(0, 12) ?? [];
  const badges = getBadges(movie);
  const country = movie.production_countries?.[0]?.iso_3166_1 ?? "Global";
  const language = movie.spoken_languages?.[0]?.english_name ?? "Unknown";

  return (
    <main className="min-h-screen bg-[#030509] text-white">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_12%_8%,rgba(124,58,237,0.16),transparent_28%),linear-gradient(180deg,#05060a_0%,#020306_56%,#050608_100%)]" />

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/75 px-5 py-4 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-6">
          <Link className="flex items-center gap-3" to="/">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-rose-500 to-violet-500 text-xl font-black shadow-lg shadow-rose-500/25">P</div>
            <span className="text-xl font-black tracking-wide sm:text-2xl">POPVERSE</span>
          </Link>
          <div className="flex items-center gap-4">
            <GlobalSearch />
            <Link className="rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm font-semibold text-zinc-200 transition hover:border-rose-400/50 hover:bg-white/10 hover:text-white" to="/cinema">
              Cinema
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative min-h-[650px] overflow-hidden">
        {movie.backdrop_path && (
          <img alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" src={backdropUrl(movie.backdrop_path)} />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/48 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030509] via-black/38 to-black/35" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#030509] to-transparent" />

        <div className="relative mx-auto grid min-h-[650px] max-w-[1600px] items-end gap-10 px-5 pb-14 pt-24 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)_380px] lg:px-16 xl:px-20">
          <div className="w-40 overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/70 sm:w-52 lg:w-full">
            {movie.poster_path ? (
              <img alt="" className="aspect-[2/3] h-full w-full object-cover" src={posterUrl(movie.poster_path)} />
            ) : (
              <div className="grid aspect-[2/3] place-items-center text-zinc-500">No poster</div>
            )}
          </div>

          <div className="max-w-4xl pb-1">
            <p className="text-base font-semibold text-zinc-300">Movie / {year(movie.release_date)} / {minutesToRuntime(movie.runtime)}</p>
            <h1 className="mt-2 text-4xl font-black leading-tight tracking-tight sm:text-5xl">{movie.title}</h1>
            <div className="mt-9 grid max-w-3xl grid-cols-2 gap-x-10 gap-y-6 text-sm sm:grid-cols-4">
              <div><p className="font-bold text-zinc-500">Rating</p><p className="mt-1 text-base font-black text-yellow-300">{rating(movie.vote_average)}</p></div>
              <div><p className="font-bold text-zinc-500">Country</p><p className="mt-1 text-base font-black">{country}</p></div>
              <div><p className="font-bold text-zinc-500">Language</p><p className="mt-1 text-base font-black">{language}</p></div>
              <div><p className="font-bold text-zinc-500">Age Rating</p><p className="mt-1 text-base font-black">13+</p></div>
            </div>
          </div>

          <aside className="space-y-3 self-end pb-2">
            {trailer && (
              <button onClick={() => setTrailerOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-600 px-5 py-3 text-sm font-black shadow-xl shadow-rose-950/35 transition hover:-translate-y-0.5 hover:bg-rose-500">
                ▶ Watch Trailer
              </button>
            )}
            <button className="flex w-full items-center justify-center rounded-full bg-violet-600 px-5 py-3 text-sm font-black shadow-xl shadow-violet-950/35 transition hover:-translate-y-0.5 hover:bg-violet-500">Mark as Watched</button>
            <button className="flex w-full items-center justify-center rounded-full bg-white/[0.1] px-5 py-3 text-sm font-black text-zinc-100 transition hover:-translate-y-0.5 hover:bg-white/[0.16]">Add to Collection</button>
          </aside>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1600px] gap-14 px-5 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:px-16 xl:px-20">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-3">
            {badges.map((badge) => (
              <span className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-bold text-zinc-100 shadow-lg shadow-black/25" key={badge}>{badge}</span>
            ))}
          </div>

          <section className="mt-12">
            <h2 className="text-3xl font-black tracking-tight">Overview</h2>
            <p className="mt-6 max-w-5xl text-lg leading-9 text-zinc-300">{movie.overview || "No overview available."}</p>
          </section>

          {cast.length > 0 && (
            <section className="mt-14 border-t border-white/10 pt-12">
              <h2 className="mb-8 text-3xl font-black tracking-tight">Cast</h2>
              <div className="-mx-5 flex gap-10 overflow-x-auto px-5 pb-6 [scrollbar-width:thin] [scrollbar-color:#7c3aed_#111827]">
                {cast.map((member) => (
                  <article className="group/cast w-32 shrink-0 text-center" key={member.id}>
                    <div className="mx-auto h-[7.5rem] w-[7.5rem] overflow-hidden rounded-full border border-white/10 bg-zinc-900 shadow-xl shadow-black/30 transition duration-300 group-hover/cast:-translate-y-1 group-hover/cast:border-violet-400/60">
                      {member.profile_path ? (
                        <img alt="" className="h-full w-full object-cover" src={`${imageBase}/w185${member.profile_path}`} />
                      ) : (
                        <div className="grid h-full w-full place-items-center text-sm font-bold text-zinc-500">No image</div>
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-black leading-tight">{member.name}</h3>
                    <p className="mt-1 text-sm leading-5 text-zinc-500">{member.character}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {providers.length > 0 && (
          <aside className="space-y-6 pt-0 lg:pt-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
              <h3 className="mb-5 text-lg font-black">Where to Watch</h3>
              <div className="flex flex-wrap gap-3">
                {providers.map((p) => (
                  <div key={p.provider_id} className="flex flex-col items-center gap-2">
                    {p.logo_path && (
                      <img alt={p.provider_name} className="h-12 w-12 rounded-xl object-cover ring-1 ring-white/10" src={`${imageBase}/w92${p.logo_path}`} />
                    )}
                    <span className="text-xs font-semibold text-zinc-400">{p.provider_name}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        )}
      </section>

      {trailerOpen && trailer && (
        <TrailerModal videoKey={trailer.key} onClose={() => setTrailerOpen(false)} />
      )}
    </main>
  );
}
