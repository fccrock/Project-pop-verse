// src/pages/SearchPage.jsx
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../utils/api";
import { getTitle, getYear, getMediaLabel, getRating, getResultHref, posterUrl, isAnime } from "../utils/tmdb";

const filters = [
  { label: "All", value: "all" },
  { label: "Movies", value: "movie" },
  { label: "TV Shows", value: "tv" },
  { label: "Anime", value: "anime" },
];

function filterResults(items, filter) {
  if (filter === "all") return items;
  if (filter === "anime") return items.filter(isAnime);
  return items.filter((i) => i.media_type === filter && !isAnime(i));
}

function sortResults(items, sort) {
  return [...items].sort((a, b) =>
    sort === "rating"
      ? (b.vote_average ?? 0) - (a.vote_average ?? 0)
      : (b.popularity ?? 0) - (a.popularity ?? 0)
  );
}

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
      {Array.from({ length: 12 }).map((_, i) => (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]" key={i}>
          <div className="aspect-[2/3] animate-pulse bg-white/10" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-4/5 animate-pulse rounded bg-white/10" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("popularity");

  useEffect(() => {
    if (query.length < 2) { setItems([]); return; }
    const controller = new AbortController();
    setIsLoading(true);
    api.search(query)
      .then((data) => {
        if (!controller.signal.aborted) {
          setItems((data.results ?? []).filter((i) => ["movie", "tv", "person"].includes(i.media_type)));
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) { setItems([]); setIsLoading(false); }
      });
    return () => controller.abort();
  }, [query]);

  const displayed = useMemo(() => sortResults(filterResults(items, filter), sort), [items, filter, sort]);

  return (
    <main className="min-h-screen bg-[#030509] px-4 py-5 text-white sm:px-6 lg:px-8">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_16%_8%,rgba(124,58,237,0.2),transparent_26%),linear-gradient(180deg,#05060b_0%,#020306_52%,#050608_100%)]" />
      <Navbar />

      <div className="mx-auto max-w-[1680px] pt-8">
        <div className="mb-10">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-violet-400">Search results</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">
            {query ? `"${query}"` : "Find anything"}
          </h1>
          {!isLoading && items.length > 0 && (
            <p className="mt-3 text-zinc-500">{displayed.length} results</p>
          )}
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-5 py-2 text-sm font-black transition ${filter === f.value ? "bg-violet-600 text-white" : "bg-white/[0.06] text-zinc-300 hover:bg-white/[0.12] hover:text-white"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-zinc-200 outline-none"
          >
            <option value="popularity">Sort: Popularity</option>
            <option value="rating">Sort: Rating</option>
          </select>
        </div>

        {isLoading && <SkeletonGrid />}

        {!isLoading && query.length < 2 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-12 text-center">
            <p className="text-xl font-black">Start searching</p>
            <p className="mt-2 text-zinc-500">Type at least 2 characters to search.</p>
          </div>
        )}

        {!isLoading && query.length >= 2 && displayed.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-12 text-center">
            <p className="text-xl font-black">No results found</p>
            <p className="mt-2 text-zinc-500">Try a different search term or filter.</p>
          </div>
        )}

        {!isLoading && displayed.length > 0 && (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            {displayed.map((item) => {
              const poster = item.poster_path ?? item.profile_path;
              return (
                <Link
                  to={getResultHref(item)}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-violet-400/50"
                  key={`${item.media_type}-${item.id}`}
                >
                  <div className="relative aspect-[2/3] bg-zinc-900">
                    {poster ? (
                      <img alt="" className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" src={posterUrl(poster)} />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-sm font-semibold text-zinc-600">No image</div>
                    )}
                    <div className="absolute right-2 top-2 rounded-full bg-black/70 px-2.5 py-1 text-xs font-black text-yellow-300 backdrop-blur">
                      {getRating(item)}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="truncate text-sm font-black">{getTitle(item)}</h3>
                    <p className="mt-1 text-xs text-zinc-500">{getYear(item)} · {getMediaLabel(item)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
