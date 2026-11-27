import { STATS } from "../../data/content";
import { photo } from "../../data/photos";
import Button from "../ui/Button";

const M = ({ children }) => <span className="text-paprika">{children}</span>;

/** Statement + photo + real product figures (the Ambra "about" strip). */
export default function Intro() {
  const table = photo("introTable", 900, 640);
  const thumbs = ["bowl", "pizza", "curry"].map((k) => photo(k, 120, 120));

  return (
    <section id="intro" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div data-reveal className="flex items-center gap-3 self-start">
            <div className="flex -space-x-2.5">
              {thumbs.map((t) => (
                <img key={t.src} src={t.src} alt="" loading="lazy" className="h-9 w-9 rounded-full border-2 border-paper object-cover" />
              ))}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-paper bg-paprika text-[11px] font-semibold text-paper">
                +6
              </span>
            </div>
            <p className="text-xs leading-4 text-ink-2">
              Six preferences
              <br />
              in every search
            </p>
          </div>

          <p data-reveal className="display max-w-[760px] text-[28px] leading-[1.08] text-ink sm:text-[36px] lg:text-[40px]">
            At <M>DineMate</M>, finding dinner is more than a search. It is a <M>short list shaped</M> by your taste, your budget,{" "}
            <M>your table</M> and <M>where the trip takes you</M>.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
          <div data-reveal className="overflow-hidden rounded-[24px]">
            <img src={table.src} alt={table.alt} loading="lazy" width="900" height="640" className="photo aspect-[4/3]" />
          </div>

          <div data-reveal>
            <dl className="grid grid-cols-3 divide-x divide-ink/15">
              {STATS.map((s) => (
                <div key={s.label} className="px-3 first:pl-0 sm:px-8">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="display num text-[44px] text-ink sm:text-[64px] lg:text-[76px]">{s.value}</dd>
                  <dd className="mt-3 text-xs leading-4 text-ink-2 sm:text-[13px]">{s.label}</dd>
                </div>
              ))}
            </dl>
            <Button href="#how-it-works" className="mt-10">
              See how it works
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
