import Link from "next/link";
import { residentialServices, type ServicePage } from "@/data/services";
import { asset } from "@/lib/asset";
import { ArrowRightIcon, PaintRollerIcon } from "@/components/Icons";

export function ServiceCard({ service }: { service: ServicePage }) {
  const href = `/${service.slug}/`;
  return (
    // An odd card left alone on the last row is centered: under the 2-column
    // grid (below lg) and the 3-column grid (lg+).
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover max-lg:last:odd:col-span-2 max-lg:last:odd:w-[calc(50%-0.375rem)] max-lg:last:odd:justify-self-center sm:max-lg:last:odd:w-[calc(50%-0.875rem)] lg:[&:nth-child(3n+1):last-child]:col-start-2">
      <Link href={href} className="block overflow-hidden">
        <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
          {service.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset(service.image)}
              alt={service.imageAlt ?? service.navLabel}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            // No photo yet for this service — neutral panel keeps the grid aligned.
            <div className="flex h-full w-full items-center justify-center bg-charcoal">
              <PaintRollerIcon width={48} height={48} className="text-white/60" />
            </div>
          )}
        </div>
      </Link>
      {/* Compact on mobile (image + title); full card from sm up */}
      <div className="flex flex-1 flex-col p-3 sm:p-5">
        <h3 className="text-center text-sm text-heading sm:text-left sm:text-lg">
          <Link href={href} className="hover:text-brand-red">
            {service.navLabel}
          </Link>
        </h3>
        <p className="mt-3 hidden flex-1 text-sm leading-relaxed sm:block">
          {service.excerpt}
        </p>
        <Link
          href={href}
          className="mt-5 hidden items-center gap-1.5 text-sm font-bold uppercase tracking-wide text-brand-red hover:gap-2.5 sm:inline-flex"
        >
          Read More <ArrowRightIcon width={16} height={16} />
        </Link>
      </div>
    </article>
  );
}

// Homepage grid shows the residential services — 2-up and compact on
// mobile, 3-up on desktop. Order comes from residentialServices: house
// washing (pressure washing) first, window cleaning second.
export function ServicesGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-7 lg:grid-cols-3">
      {residentialServices.map((s) => (
        <ServiceCard key={s.slug} service={s} />
      ))}
    </div>
  );
}
