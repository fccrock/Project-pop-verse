// src/components/GlobalSearch.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import { getTitle, getYear, getMediaLabel, getRating, getResultHref, posterUrl } from "../utils/tmdb";

function SearchIcon({ className = "h-5 w-5" }) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="m21 21-4.2-4.2M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z"
        stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function Spinner() {
  return <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-violet-400" />;
}

export default function GlobalSearch({ className = "" }) {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const trimmed = query.trim();
  const visible = useMemo(() => results.slice(0, 8), [results]);
  const isOpen = isFocused && trimmed.length > 1;

  useEffect(() => {
    if (trimmed.length < 2) { setResults([]); setIsLoading(false); return; }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const data = await api.search(trimmed);
        if (!controller.signal.aborted) {
          setResults((data.results ?? []).filter((i) => ["movie", "tv", "person"].includes(i.media_type)));
          setActiveIndex(-1);
        }
      } catch (_) {
        if (!controller.signal.aborted) setResults([]);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }, 320);

    return () => { controller.abort(); clearTimeout(timer); };
  }, [trimmed]);

  useEffect(() => {
    function onDown(e) {
      if (!wrapperRef.current?.contains(e.target)) { setIsFocused(false); setActiveIndex(-1); }
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  function goToSearch() {
    if (trimmed.length < 2) return;
    setIsFocused(false);
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  function onKeyDown(e) {
    if (e.key === "Escape") { setIsFocused(false); setActiveIndex(-1); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActiveIndex((c) => Math.min(c + 1, visible.length - 1)); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); setActiveIndex((c) => Math.max(c - 1, -1)); return; }
    if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && visible[activeIndex]) {
        setIsFocused(false);
        navigate(getResultHref(visible[activeIndex]));
        return;
      }
      goToSearch();
    }
  }

  return (
    <div className={`relative hidden lg:block ${className}`} ref={wrapperRef}>
      <div className={`flex h-12 items-center rounded-2xl border bg-white/[0.055] px-4 text-zinc-400 shadow-inner shadow-black/30 backdrop-blur-xl transition-all duration-300 ${isFocused ? "w-[420px] border-violet-400/50 bg-white/[0.075] shadow-[0_0_35px_rgba(124,58,237,0.16)]" : "w-[320px] border-white/10"}`}>
        <SearchIcon className="h-5 w-5 shrink-0" />
        <input
          aria-label="Search Popverse"
          className="min-w-0 flex-1 bg-transparent px-3 text-sm font-medium text-white outline-none placeholder:text-zinc-500"
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={onKeyDown}
          placeholder="Search movies, shows, anime..."
          value={query}
        />
        {isLoading ? <Spinner /> : (
          <button aria-label="Search" className="rounded-full px-2 py-1 text-xs font-bold text-zinc-400 transition hover:text-white" onClick={goToSearch} type="button">
            Enter
          </button>
        )}
      </div>

      <div className={`absolute right-0 top-14 z-[80] w-[460px] overflow-hidden rounded-3xl border border-white/10 bg-[#080a10]/95 shadow-2xl shadow-black/60 backdrop-blur-2xl transition-all duration-200 ${isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"}`}>
        <div className="border-b border-white/10 px-5 py-4">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-violet-300">Popverse Search</p>
          <p className="mt-1 text-sm text-zinc-500">Results for "{trimmed}"</p>
        </div>

        {isLoading && (
          <div className="space-y-3 p-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="flex animate-pulse gap-3 rounded-2xl bg-white/[0.04] p-3" key={i}>
                <div className="h-16 w-11 rounded-lg bg-white/10" />
                <div className="flex-1 space-y-3 py-1">
                  <div className="h-3 w-2/3 rounded bg-white/10" />
                  <div className="h-3 w-1/3 rounded bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && visible.length > 0 && (
          <div className="max-h-[560px] overflow-y-auto p-3">
            {visible.map((item, index) => {
              const href = getResultHref(item);
              const poster = item.poster_path ?? item.profile_path;
              return (
                <Link
                  className={`group flex items-center gap-3 rounded-2xl p-3 transition ${activeIndex === index ? "bg-violet-500/20 ring-1 ring-violet-300/30" : "hover:bg-white/[0.07]"}`}
                  to={href}
                  key={`${item.media_type}-${item.id}`}
                  onClick={() => setIsFocused(false)}
                >
                  <div className="h-16 w-11 shrink-0 overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
                    {poster ? (
                      <img alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" src={posterUrl(poster, "w185")} />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-[10px] font-bold text-zinc-600">No art</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-black text-white">{getTitle(item)}</h3>
                    <p className="mt-1 text-xs font-medium text-zinc-500">{getYear(item)} / {getMediaLabel(item)}</p>
                  </div>
                  <div className="rounded-full bg-yellow-400/10 px-2.5 py-1 text-xs font-black text-yellow-300">{getRating(item)}</div>
                </Link>
              );
            })}
          </div>
        )}

        {!isLoading && trimmed.length > 1 && visible.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-lg font-black">No titles found</p>
            <p className="mt-2 text-sm text-zinc-500">No titles found in the Popverse universe.</p>
          </div>
        )}

        {!isLoading && visible.length > 0 && (
          <button className="w-full border-t border-white/10 px-5 py-4 text-sm font-black text-violet-200 transition hover:bg-white/[0.06] hover:text-white" onClick={goToSearch} type="button">
            View all results
          </button>
        )}
      </div>
    </div>
  );
}
