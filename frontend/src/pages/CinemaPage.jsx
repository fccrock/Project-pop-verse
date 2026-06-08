// src/pages/CinemaPage.jsx
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useFetch } from "../hooks/useFetch";
import { api } from "../utils/api";
import { posterUrl, backdropUrl, getRating } from "../utils/tmdb";

function SkeletonRow() {
  return (
    <div className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="w-[170px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 sm:w-[210px]">
          <div className="aspect-[2/3] animate-pulse bg-white/10" />
          <div className="space-y-2 p-4">
            <div className="h-3 w-3/4 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

function MovieRow({ title, eyebrow, movies }) {
  return (
    <section className="mt-12 first:mt-0">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-rose-400">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        </div>
      </div>
      <div className="-mx-4 flex gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] [scrollbar-color:#e11d48_#111827]">
        {movies.map((movie) => (
          <Link
            to={`/cinema/${movie.id}`}
            className="group w-[170px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-xl shadow-black/35 transition duration-300 hover:-translate-y-2 hover:border-rose-400/50 sm:w-[210px]"
            key={movie.id}
          >
            <div className="relative aspect-[2/3] overflow-hidden bg-zinc-900">
              {movie.poster_path ? (
                <img alt="" className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-110 group-hover:opacity-100" src={posterUrl(movie.poster_path)} />
              ) : (
                <div className="grid h-full w-full place-items-center px-5 text-center text-sm font-semibold text-zinc-500">Poster unavailable</div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute right-3 top-3 rounded-full bg-black/70 px-3 py-1 text-sm font-black text-yellow-300 backdrop-blur">
                {getRating(movie)}
              </div>
            </div>
            <div className="p-4">
              <h3 className="truncate text-base font-black sm:text-lg">{movie.title ?? movie.name ?? "Untitled"}</h3>
              <p className="mt-1 text-sm font-medium text-zinc-500">{movie.release_date?.slice(0, 4) || "Coming soon"}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function CinemaPage() {
  const { data, loading, error } = useFetch(() => api.getTrendingMovies(), []);

  const movies = data?.results ?? [];
  const heroMovie = movies.find((m) => m.backdrop_path) ?? movies[0];
  const topRated = [...movies].sort((a, b) => b.vote_average - a.vote_average).slice(0, 12);
  const latest = movies.slice(0, 12);

  return (
    <main className="min-h-screen bg-[#030509] px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_18%_10%,rgba(244,63,94,0.18),transparent_30%),radial-gradient(circle_at_82%_14%,rgba(124,58,237,0.18),transparent_28%),linear-gradient(180deg,#05060b_0%,#020306_55%,#050608_100%)]" />

      <Navbar accent="rose" />

      <section className="mx-auto mt-6 max-w-[1680px] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/60">
        <div className="relative min-h-[430px]">
          <img
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-70"
            src={heroMovie?.backdrop_path ? backdropUrl(heroMovie.backdrop_path) : "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2200&auto=format&fit=crop"}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="relative flex min-h-[430px] max-w-3xl flex-col justify-end p-7 sm:p-10 lg:p-14">
            <p className="text-sm font-black uppercase tracking-[0.26em] text-rose-400">Cinema</p>
            <h1 className="mt-4 text-5xl font-black leading-none tracking-tight sm:text-7xl">
              {heroMovie?.title ?? "Trending movies, all in one frame."}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
              Fresh picks from TMDb, updated with posters, ratings, and a dark cinematic shelf built for browsing.
            </p>
            {heroMovie && (
              <div className="mt-6 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur">
                <span className="text-yellow-300">{getRating(heroMovie)}</span>
                <span className="text-zinc-400">TMDb rating</span>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1680px] pb-16 pt-10">
        {loading && (
          <>
            <div className="mb-4 h-8 w-64 animate-pulse rounded bg-white/10" />
            <SkeletonRow />
            <div className="mb-4 mt-12 h-8 w-64 animate-pulse rounded bg-white/10" />
            <SkeletonRow />
          </>
        )}
        {error && (
          <div className="rounded-2xl border border-red-500/20 bg-red-950/20 p-8 text-red-300">
            Failed to load movies: {error}
          </div>
        )}
        {!loading && !error && movies.length > 0 && (
          <>
            <MovieRow eyebrow="TMDb this week" movies={latest} title="Trending Movies" />
            <MovieRow eyebrow="Highest rated in the trend" movies={topRated} title="Popular Picks" />
          </>
        )}
        {!loading && !error && movies.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-8 text-zinc-300">
            No movies found. Make sure TMDB_TOKEN is set in your .env file and the backend is running.
          </div>
        )}
      </div>
    </main>
  );
}
