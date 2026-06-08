// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import GlobalSearch from "./GlobalSearch";

const navItems = ["Home", "Explore", "Collections", "Community"];

function BellIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24">
      <path d="M15.8 17.5H8.2a2 2 0 0 1-1.8-2.9l.7-1.4V9.8a4.9 4.9 0 0 1 9.8 0v3.4l.7 1.4a2 2 0 0 1-1.8 2.9ZM10 20h4"
        stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

export default function Navbar({ activePage = "Home", accent = "violet" }) {
  const accentMap = {
    violet: { logo: "from-violet-500 to-fuchsia-500 shadow-violet-500/30", bar: "bg-violet-500 shadow-[0_0_18px_rgba(139,92,246,0.9)]" },
    rose:   { logo: "from-rose-500 to-violet-500 shadow-rose-500/25",    bar: "bg-rose-500   shadow-[0_0_18px_rgba(244,63,94,0.9)]" },
  };
  const a = accentMap[accent] ?? accentMap.violet;

  return (
    <nav className="mx-auto flex max-w-[1840px] items-center justify-between gap-5 py-2">
      <Link className="flex min-w-fit items-center gap-3" to="/">
        <div className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br ${a.logo} text-xl font-black shadow-lg`}>
          P
        </div>
        <span className="text-xl font-black tracking-wide sm:text-2xl">POPVERSE</span>
      </Link>

      <div className="hidden items-center gap-14 text-base font-medium text-zinc-300 lg:flex">
        {navItems.map((item) => (
          <Link
            className={`relative pb-4 transition hover:text-white ${item === activePage ? "text-white" : ""}`}
            to={item === "Home" ? "/" : "#"}
            key={item}
          >
            {item}
            {item === activePage && (
              <span className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full ${a.bar}`} />
            )}
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-end gap-4">
        <GlobalSearch />
        <button aria-label="Notifications" className="hidden h-11 w-11 place-items-center rounded-full text-zinc-300 transition hover:bg-white/10 hover:text-white sm:grid">
          <BellIcon />
        </button>
        <button aria-label="Profile" className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-violet-500/70 bg-zinc-900 shadow-lg shadow-violet-950/40">
          <img alt="" className="h-full w-full object-cover"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#030509] bg-violet-500" />
        </button>
      </div>
    </nav>
  );
}
