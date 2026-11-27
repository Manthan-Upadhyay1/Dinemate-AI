import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TRAVELLERS } from "../../data/content";
import { photo } from "../../data/photos";
import { cx } from "../../utils/helpers";

function RailButton({ dir, disabled, onClick }) {
  const Icon = dir === "prev" ? ArrowLeft : ArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={cx(
        "flex h-11 w-11 items-center justify-center rounded-full transition-[background-color,color,transform] duration-150 active:scale-95",
        disabled ? "cursor-default bg-ink/10 text-ink/40" : "bg-ink text-paper hover:bg-paprika",
      )}
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden />
    </button>
  );
}

/** "Something for every occasion": a snapping card rail with prev / next buttons. */
export default function Travellers() {
  const railRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setEdges({ start: rail.scrollLeft < 4, end: rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scrollByCard = (dir) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!card) return;
    const step = card.getBoundingClientRect().width + 20;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="travellers" className="overflow-hidden bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          <h2 data-reveal className="display text-[40px] text-ink sm:text-[52px] lg:text-[56px]">
            A profile for
            <br />
            every kind of trip.
          </h2>
          <div className="flex shrink-0 gap-2 pb-1">
            <RailButton dir="prev" disabled={edges.start} onClick={() => scrollByCard(-1)} />
            <RailButton dir="next" disabled={edges.end} onClick={() => scrollByCard(1)} />
          </div>
        </div>

        <ul
          ref={railRef}
          onScroll={measure}
          className="rail -mr-4 mt-10 flex gap-5 overflow-x-auto pr-4 sm:-mr-6 sm:pr-6 lg:-mr-10 lg:pr-10"
          aria-label="Traveller types"
        >
          {TRAVELLERS.map((t) => {
            const img = photo(t.photo, 640, 640);
            return (
              <li key={t.title} className="w-[72%] shrink-0 sm:w-[44%] lg:w-[calc((100%-60px)/4.3)]">
                <div className="overflow-hidden rounded-[18px]">
                  <img src={img.src} alt={img.alt} loading="lazy" width="640" height="640" className="photo aspect-[5/4]" />
                </div>
                <h3 className="mt-4 text-[15px] font-semibold text-paprika">{t.title}</h3>
                <p className="mt-1 max-w-[260px] text-[13px] leading-5 text-ink-2">{t.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
