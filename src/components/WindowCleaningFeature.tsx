import Link from "next/link";
import { business } from "@/data/business";
import { serviceTownPages } from "@/data/serviceTowns";
import { getTown } from "@/data/towns";
import { asset } from "@/lib/asset";
import { Section } from "@/components/Section";
import { ArrowRightIcon, CheckIcon, PhoneIcon } from "@/components/Icons";

const SERVICE_SLUG = "window-cleaning-worcester-ma";

const points = [
  "Streak-free glass, inside and out",
  "Screens, sills and tracks cleaned too",
  "Second-story windows and skylights reached safely",
  "Easy to add to a house wash, one visit",
];

// Homepage spotlight for window cleaning, the business's #2 service after
// pressure washing. NOT CURRENTLY USED: taken off the homepage for winter
// (2026-12). To bring it back in spring, render <WindowCleaningFeature />
// in src/app/page.tsx directly below the "Pro Services We Offer" section.
export default function WindowCleaningFeature() {
  const townLinks = serviceTownPages
    .filter((p) => p.serviceSlug === SERVICE_SLUG)
    .map((p) => ({ href: `/${p.slug}/`, name: getTown(p.townSlug)?.name }))
    .filter((t): t is { href: string; name: string } => Boolean(t.name));

  return (
    <Section className="bg-neutral-50">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="relative overflow-hidden rounded-2xl shadow-card ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset("/images/2015/07/AFTER-power-washing-house.webp")}
            alt="Clean windows and siding on a home in Worcester County, MA — Pro Pressure Washing window cleaning"
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow">
            Now Booking
          </span>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">
            Window Cleaning · Worcester County
          </p>
          <h2 className="mt-2 text-2xl leading-tight text-heading sm:text-4xl">
            Streak-Free Window Cleaning, Inside &amp; Out
          </h2>
          <p className="mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base">
            Pollen, road film and hard-water spots dull every window on the
            house. We hand-detail the glass, frames and tracks so your home or
            storefront lets in all the light it should, and the view stays
            clear for the season.
          </p>

          <ul className="mt-4 grid gap-2 sm:mt-5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <CheckIcon width={18} height={18} className="mt-0.5 shrink-0 text-brand-red" />
                <span className="text-sm text-body">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/contact-us/" className="btn">
              Get a Window Cleaning Quote
              <ArrowRightIcon width={16} height={16} />
            </Link>
            <a
              href={`tel:${business.phone.tel}`}
              className="btn btn-outline !border-brand-red !text-brand-red hover:!bg-brand-red hover:!text-white"
            >
              <PhoneIcon width={16} height={16} />
              {business.phone.display}
            </a>
          </div>

          <p className="mt-5 text-sm">
            <Link href={`/${SERVICE_SLUG}/`} className="font-semibold text-brand-red hover:underline">
              More about our window cleaning
            </Link>
            {townLinks.map((t) => (
              <span key={t.href}>
                {" · "}
                <Link href={t.href} className="text-brand-red hover:underline">
                  {t.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </Section>
  );
}
