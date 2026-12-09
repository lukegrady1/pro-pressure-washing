// Service-in-town landing pages (e.g. window cleaning in Holden). Each entry
// is one page at /[slug]/ with UNIQUE copy — same rules as the service and town
// pages (SITE-SPEC 5.1 / 9.3): no boilerplate reuse, no published prices.
//
// A page here is linked from its parent service page's town list and from the
// town page's service list, so each one has two natural internal links in.

import type { ServiceFaq, ServiceSection } from "@/data/services";

export type ServiceTownPage = {
  slug: string; // top-level URL segment, e.g. "window-cleaning-holden-ma"
  serviceSlug: string; // parent service page
  townSlug: string; // parent town page
  keyword: string;
  title: string;
  metaDescription: string;
  h1: string;
  kicker: string;
  excerpt: string;
  intro: string[];
  sections: ServiceSection[];
  benefits: string[];
  faqs: ServiceFaq[];
};

export const serviceTownPages: ServiceTownPage[] = [
  {
    slug: "window-cleaning-holden-ma",
    serviceSlug: "window-cleaning-worcester-ma",
    townSlug: "pressure-washing-holden-ma",
    keyword: "window cleaning Holden MA",
    title: "Window Cleaning Holden MA | Local, Streak-Free Glass",
    metaDescription:
      "Window cleaning in Holden, MA from a crew based right in town. Streak-free glass inside & out, plus screens, tracks & skylights. Call (508) 736-0089.",
    h1: "Window Cleaning in Holden, MA",
    kicker: "Holden's Local Window Cleaners",
    excerpt:
      "Streak-free windows for Holden homes from a crew that lives here — glass inside and out, screens, sills, tracks and skylights.",
    intro: [
      "Pro Pressure Washing is based on Reservoir Street, so when a Holden homeowner calls about their windows, the crew that shows up is a neighbor. Our window cleaning covers glass inside and out, plus the screens, frames, sills and tracks, for homes across town — from Chaffins and Jefferson to Dawson and the streets off Main.",
      "Being local makes window cleaning easy to fit in. Scheduling is quick, and a lot of Holden families already have us wash the house every spring; adding the windows to that visit means the siding and the glass are finished together by one familiar, insured crew.",
    ],
    sections: [
      {
        h2: "Why Holden windows get dirty fast",
        body: [
          "Holden is one of the most wooded towns in the area, and that shows up on the glass. Spring brings a heavy coat of yellow pine and oak pollen, summer adds sap and tree debris, and the shade on so many lots keeps windows damp long enough for a gray film to build up. By fall, north-facing windows and anything under a big tree can look hazy even after a rain. A professional cleaning clears all of it, glass and frame, so the view back into the woods is actually clear.",
        ],
      },
      {
        h2: "Colonials, capes and ranches, inside and out",
        body: [
          "Holden's colonials have second-story windows you can't safely reach from a stepladder, the capes have dormers on a steep roof, and many homes have skylights, sunrooms or a wall of glass facing the back yard. We have the equipment to reach the high and awkward glass safely, and we clean interior glass too when you want the full job. Older homes with storm windows and true divided lights get the extra hand detailing they need, pane by pane.",
        ],
      },
      {
        h2: "Screens, sills and tracks, not just glass",
        body: [
          "Clean glass in a dirty frame doesn't stay clean for long. We wipe down screens, clear the pollen, dead bugs and grit out of the tracks, and clean the sills and frames, so the next rain doesn't wash that dirt straight back down the pane. It's the difference between windows that look good for a day and windows that stay clear through the season.",
        ],
      },
      {
        h2: "Pair it with a house wash",
        body: [
          "Window cleaning is the natural finish to a house soft wash: once the siding is clean, dirty glass stands out more than ever. Holden customers often book both together in spring, or windows with a fall gutter and roof cleaning, so the whole outside of the house is done in one visit.",
          "Pricing is simple and up front. We'll count the windows, ask whether you want inside, outside or both, and give you a clear quote before any work starts — the same honest, no-pressure approach our Holden customers already know from our washing services.",
        ],
      },
    ],
    benefits: [
      "Based in Holden — quick, flexible scheduling",
      "Streak-free glass inside and out",
      "Second-story windows, dormers and skylights reached safely",
      "Screens, sills and tracks cleaned too",
      "Easy to add to a house wash or gutter cleaning",
    ],
    faqs: [
      {
        q: "Are you actually local to Holden?",
        a: "Yes. Pro Pressure Washing is based on Reservoir Street in Holden, so we're cleaning windows in our own town, usually with a quick turnaround on scheduling.",
      },
      {
        q: "Do you clean the inside of the windows too?",
        a: "Yes. We clean exterior glass, interior glass or both. Many Holden homeowners do the outside in spring after pollen season and both inside and out once a year for a deeper clean.",
      },
      {
        q: "Can you reach second-story windows and skylights?",
        a: "Yes. We have the equipment to safely clean second-story windows, dormers and skylights that you can't reach from a stepladder.",
      },
      {
        q: "Can you wash the house and clean the windows in one visit?",
        a: "Absolutely. A lot of Holden customers book window cleaning alongside a spring house wash so the siding and glass are both finished in one trip.",
      },
      {
        q: "How much does window cleaning cost in Holden?",
        a: "It depends on the number and type of windows and whether you want inside, outside or both, so we quote each home. Fill out our quick quote form or call (508) 736-0089 for a fast, free quote.",
      },
    ],
  },
  {
    slug: "window-cleaning-shrewsbury-ma",
    serviceSlug: "window-cleaning-worcester-ma",
    townSlug: "pressure-washing-shrewsbury-ma",
    keyword: "window cleaning Shrewsbury MA",
    title: "Window Cleaning Shrewsbury MA | Streak-Free Results",
    metaDescription:
      "Window cleaning in Shrewsbury, MA for homes and storefronts. Streak-free glass inside & out, screens, tracks & high windows. Call (508) 736-0089.",
    h1: "Window Cleaning in Shrewsbury, MA",
    kicker: "Window Cleaning for Shrewsbury Homes & Businesses",
    excerpt:
      "Crystal-clear glass for Shrewsbury's family homes, custom builds and storefronts — inside and out, with screens, sills and tracks done too.",
    intro: [
      "Shrewsbury homeowners take real pride in their homes, and nothing makes a well-kept house look finished like clean, streak-free glass. Our window cleaning covers glass inside and out, plus screens, frames, sills and tracks, for homes across town — a mid-century cape near White City, a colonial off Main Street, or a newer custom home in one of the developments along Route 20.",
      "We're about 20 minutes away in Holden, and Shrewsbury is one of our busiest towns for exterior work. The same insured, family-owned crew that washes houses here every week can take care of the windows too, with the same no-pressure quotes and tidy job sites our customers already expect.",
    ],
    sections: [
      {
        h2: "Clean windows for listings and move-ins",
        body: [
          "Shrewsbury's housing market moves quickly, and clean glass is one of the cheapest ways to make a home look its best in listing photos and at open houses — rooms read brighter and the view reads clearer. New owners often want the windows done before the furniture goes in, too, while every pane is easy to reach. We can work around a listing date or a closing and turn the job around quickly.",
        ],
      },
      {
        h2: "Tall foyers, big glass and sunrooms",
        body: [
          "The newer custom homes around town come with two-story foyers, transom and palladian windows, sunrooms and walls of glass facing the back yard and the pool. That glass is beautiful when it's clean and shows every streak when it isn't. We have the equipment to reach high windows safely and hand-detail large panes with professional squeegee technique, so there's no film or lint left when the afternoon sun comes through.",
        ],
      },
      {
        h2: "Lake air, pollen and road film",
        body: [
          "Homes near Lake Quinsigamond and the tree-lined streets around town pick up a mix of humidity, pollen and mineral spotting, and the homes and businesses along Route 9 and Route 20 get a steady coat of road film. We remove hard-water spots, pollen and grime from the glass and clean the frames, sills and tracks, so dirt doesn't run straight back down the pane after the next storm.",
        ],
      },
      {
        h2: "Storefronts and offices too",
        body: [
          "Clean glass is the first thing customers notice at a storefront, restaurant or office. We clean commercial windows along Route 9, Route 20 and in Shrewsbury's plazas on a one-time or recurring schedule, and we can pair it with sidewalk and entryway cleaning so the whole front of the business looks sharp.",
          "Quotes are clear and up front. We'll look at the number and size of the windows and how high they go, then give you an exact price before any work starts — no surprises on the invoice.",
        ],
      },
    ],
    benefits: [
      "Fast turnarounds for listings and move-ins",
      "Tall foyer, transom and sunroom glass reached safely",
      "Streak-free, hand-detailed finish inside and out",
      "Screens, sills and tracks cleaned too",
      "Homes, storefronts and offices — one-time or recurring",
    ],
    faqs: [
      {
        q: "Can you clean the windows before we list the house?",
        a: "Yes. Pre-listing window cleaning is a common request in Shrewsbury. Clean glass makes rooms look brighter in photos and at showings, and we'll schedule the job around your listing date.",
      },
      {
        q: "Can you reach the high windows in a two-story foyer?",
        a: "Yes. We have the equipment to safely clean tall foyer, transom and other high windows inside and out — a common need in Shrewsbury's newer custom homes.",
      },
      {
        q: "Do you clean storefront and office windows in Shrewsbury?",
        a: "We do. We clean commercial glass on a one-time or recurring schedule and can combine it with sidewalk and entryway cleaning.",
      },
      {
        q: "How far is Shrewsbury from your base?",
        a: "About 20 minutes southeast of Holden. We're in Shrewsbury most weeks for exterior work, so scheduling window cleaning here is easy. Call (508) 736-0089 for current availability.",
      },
      {
        q: "How much does window cleaning cost in Shrewsbury?",
        a: "It depends on the number, size and height of the windows and whether you want inside, outside or both, so we quote every home and business individually. Fill out our quote form or call (508) 736-0089 for a fast, free quote.",
      },
    ],
  },
];

export function getServiceTownPage(slug: string): ServiceTownPage | undefined {
  return serviceTownPages.find((p) => p.slug === slug);
}

// The dedicated page for a service in a town, if one exists — used by the
// service and town templates to link to the specific page instead of the
// generic one.
export function findServiceTownPage(
  serviceSlug: string,
  townSlug: string,
): ServiceTownPage | undefined {
  return serviceTownPages.find(
    (p) => p.serviceSlug === serviceSlug && p.townSlug === townSlug,
  );
}
