import { ArrowUpRight, MapPin, Star } from "lucide-react";
import { cx } from "../../utils/helpers";

/** One Google Places result, as a row in a ranked list. */
export default function RestaurantCard({ place, rank }) {
  const top = rank === 1;
  return (
    <li
      className="rise-in flex items-start gap-4 border-b border-line py-4 last:border-b-0"
      style={{ animationDelay: `${Math.min(rank - 1, 5) * 50}ms` }}
    >
      <span className="w-5 shrink-0 pt-0.5 font-mono text-xs text-ink-3">{rank}</span>

      <div className="min-w-0 flex-1">
        <div className="leader">
          <h4 className={cx("min-w-0 truncate text-[15px]", top ? "font-medium text-ink" : "text-ink")}>{place.name}</h4>
          <span className="leader-dots text-ink" aria-hidden />
          <span className={cx("num shrink-0 font-mono text-sm", top ? "text-paprika" : "text-ink-2")}>
            {place.score}
            <span className="sr-only"> percent match</span>
          </span>
        </div>
        <p className="mt-1 flex items-start gap-1.5 text-[13px] leading-5 text-ink-2">
          <MapPin size={13} strokeWidth={1.5} className="mt-[3px] shrink-0 text-ink-3" aria-hidden />
          <span className="line-clamp-2">{place.address}</span>
        </p>
        <div className="mt-2 flex items-center gap-3 text-xs text-ink-3">
          <span className="inline-flex items-center gap-1">
            <Star size={12} strokeWidth={1.5} aria-hidden />
            <span className="num">{place.rating}</span>
          </span>
          {place.mapsUrl && (
            <a
              href={place.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-ink-2 underline decoration-line-strong underline-offset-2 transition-colors duration-150 hover:text-ink"
            >
              Open in Google Maps
              <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
