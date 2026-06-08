// src/components/TrailerModal.jsx
import { useEffect } from "react";

export default function TrailerModal({ videoKey, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-4xl px-4" onClick={(e) => e.stopPropagation()}>
        <button
          aria-label="Close trailer"
          className="absolute -top-12 right-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-2xl shadow-black">
          <iframe
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="h-full w-full"
            src={`https://www.youtube.com/embed/${videoKey}?autoplay=1`}
            title="Trailer"
          />
        </div>
      </div>
    </div>
  );
}
