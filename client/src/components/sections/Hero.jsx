import { ArrowUpRight, MapPin } from "lucide-react";
import { useDemo } from "../../context/DemoContext";
import { photo } from "../../data/photos";
import Button from "../ui/Button";

/** Small green leaf set inline with the headline */
function LeafMark({ className }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path d="M4 40C10 14 30 4 60 6c-2 26-20 40-46 36" fill="#3f6a2a" />
      <path d="M60 6C42 16 24 28 4 40" fill="none" stroke="#2c4d1c" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 30c6-1 13 0 19 3M33 21c5 0 10 1 15 4" fill="none" stroke="#2c4d1c" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Hero() {
  const { openDemo } = useDemo();
  const pill = photo("heroPill", 360, 200);
  const room = photo("heroRoom", 2000, 900);

  return (
    <section id="home" className="bg-paper pt-16">
      <div className="mx-auto max-w-[1280px] px-4 pb-8 pt-10 sm:px-6 lg:px-10 lg:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
          {/* two lines like a menu header: text + photo pill, then leaf + text (decorations hide on phones) */}
          <h1 className="display rise-in text-[44px] text-ink sm:text-[72px] lg:text-[84px] xl:text-[92px]">
            <span className="flex items-center gap-x-[0.16em] sm:whitespace-nowrap">
              Dinner that fits
              <img
                src={pill.src}
                alt=""
                width="180"
                height="100"
                fetchPriority="high"
                className="hidden h-[0.78em] w-[1.45em] shrink-0 rounded-full object-cover sm:block"
              />
            </span>
            <span className="flex items-center gap-x-[0.12em] sm:whitespace-nowrap sm:pl-[0.3em]">
              <LeafMark className="hidden h-[0.6em] w-auto shrink-0 -rotate-6 sm:block" />
              wherever you land.
            </span>
          </h1>

          <div className="rise-in flex max-w-[260px] flex-col items-start gap-5 [animation-delay:80ms] lg:items-end lg:pb-3 lg:text-right">
            <p className="text-[13px] leading-5 text-ink-2">
              Save your cuisine, budget, diet, group size and ambience once. DineMate finds restaurants near you and ranks them
              against it.
            </p>
            <Button onClick={() => openDemo()}>Find a restaurant</Button>
          </div>
        </div>

        <div className="rise-in relative mt-8 overflow-hidden rounded-[28px] [animation-delay:140ms] lg:mt-10">
          <img
            src={room.src}
            alt={room.alt}
            width="2000"
            height="900"
            fetchPriority="high"
            className="photo aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/7]"
          />

          <button
            type="button"
            onClick={() => openDemo()}
            className="group absolute bottom-4 left-4 flex items-center gap-4 rounded-2xl bg-paper/95 py-3 pl-3 pr-5 text-left shadow-[0_12px_32px_rgb(30_14_10/0.18)] backdrop-blur transition-[background-color] duration-150 hover:bg-paper sm:bottom-6 sm:left-6"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 text-ink">
              <MapPin size={20} strokeWidth={1.5} aria-hidden />
            </span>
            <span>
              <span className="flex items-center gap-1 text-[17px] font-semibold text-ink">
                Find a table nearby
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
              <span className="mt-0.5 block text-xs text-ink-3">Any city · ranked for you</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
