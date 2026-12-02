import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass, Phone, ShieldCheck, Users } from "lucide-react";
import {
  CONTACTS,
  DAY_ROUTES,
  FAQ_EN,
  MULTIDAY_TRIPS_EN,
} from "@/data/site-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PhotoGallery } from "@/components/PhotoGallery";
import { FaqSection } from "@/components/FaqSection";
import { Picture } from "@/components/Picture";

export const Route = createFileRoute("/en")({
  head: () => ({
    meta: [
      { title: "Crystal Horizon — Southern Urals Hiking & Belaya River Rafting" },
      {
        name: "description",
        content:
          "Mountains. Rivers. People. Guided day hikes (Yalangas, Aigir, Yandyk), Belaya River rafting, and multi-day trips from Beloretsk in the Southern Urals.",
      },
      {
        property: "og:title",
        content: "Crystal Horizon — Discover the Southern Urals",
      },
      {
        property: "og:description",
        content:
          "Guided mountain trails, summer Belaya River rafting, and tailored multi-day trips from Beloretsk.",
      },
      { property: "og:url", content: "https://dtm752.github.io/hgorisont-test/en" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://dtm752.github.io/hgorisont-test/assets/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:site_name", content: "Crystal Horizon" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://dtm752.github.io/hgorisont-test/assets/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://dtm752.github.io/hgorisont-test/en" }],
  }),
  component: EnglishHomePage,
});

function EnglishHomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang="en" />

      <main className="flex-1">
        <section className="relative flex min-h-[620px] items-end overflow-hidden bg-graphite-deep text-graphite-foreground sm:min-h-[720px]">
          <Picture
            name="hero-ridge-light"
            alt="Hikers walking along an open mountain ridge in the Southern Urals"
            className="absolute inset-0 h-full w-full object-cover"
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
          <div className="hero-scrim absolute inset-0" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
            <p className="editorial-eyebrow text-turquoise-soft">
              Mountains. Rivers. People.
            </p>
            <h1 className="mt-3 max-w-4xl text-5xl leading-[0.98] font-semibold tracking-tight sm:text-7xl">
              Discover the Southern Urals.{" "}
              <span className="italic text-sand">Discover more.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-graphite-foreground/85 sm:text-lg">
              Guided mountain hikes, summer rafting on the Belaya River, and multi-day
              journeys departing from Beloretsk, Republic of Bashkortostan.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#routes"
                className="inline-flex items-center gap-3 bg-turquoise px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
              >
                <span>Explore routes</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contacts"
                className="inline-flex items-center gap-2 border border-graphite-foreground/40 px-6 py-3.5 text-sm font-medium text-graphite-foreground hover:bg-graphite-foreground/10"
              >
                <span>Contact organizer</span>
              </a>
            </div>
          </div>
        </section>

        <section id="routes" className="bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="editorial-eyebrow text-turquoise">Day Routes</p>
                <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                  Yalangas, Aigir, Yandyk
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Year-round day departures from Beloretsk. Exact dates, pricing, and
                logistics are confirmed directly before each trip.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DAY_ROUTES.map((route) => (
                <article
                  key={route.slug}
                  className="flex flex-col border border-border bg-card"
                >
                  <div className="h-60 overflow-hidden bg-graphite">
                    <Picture
                      name={route.imageName}
                      alt={route.titleEn}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="editorial-eyebrow text-turquoise">
                        {route.elevationEn}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold">{route.titleEn}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {route.summaryEn}
                      </p>
                    </div>
                    <a
                      href="#contacts"
                      className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                    >
                      <span>Ask about next departure</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="river" className="grid bg-graphite text-graphite-foreground lg:grid-cols-12">
          <div className="relative min-h-[300px] lg:col-span-6">
            <Picture
              name="rafting"
              alt="Summer rafting along limestone cliffs on the Belaya River"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-4 py-14 sm:px-10 lg:col-span-6 lg:px-16">
            <p className="editorial-eyebrow text-sand">Belaya River · May to August</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
              See the Urals <span className="italic text-turquoise-soft">from the water.</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-graphite-foreground/85">
              Summer rafting trips on the Belaya River — from the classic Arsky Stone to
              Azapkina Meadow stretch to 7-day expeditions following historic Route No. 59,
              plus 1 to 4-day floats on the Inzer, Zilim, Ai, and Agidel rivers.
            </p>
          </div>
        </section>

        <section id="multiday" className="border-b border-border bg-stone-warm py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Multi-day Journeys</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
              Stay longer in the Urals
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {MULTIDAY_TRIPS_EN.map((trip) => (
                <article
                  key={trip.title}
                  className="flex flex-col justify-between border border-border bg-card p-6"
                >
                  <div>
                    <span className="inline-block border border-sand bg-sand-soft px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase">
                      {trip.duration}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold">{trip.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {trip.description}
                    </p>
                  </div>
                  <a
                    href="#contacts"
                    className="mt-6 inline-flex items-center gap-2 border-t border-border pt-4 text-xs font-semibold tracking-wider text-primary uppercase hover:text-turquoise"
                  >
                    <span>Request itinerary</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="guide" className="border-b border-border bg-card py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Picture
                name="guide-andrey"
                alt="Andrey Ivanyuta in the Southern Urals"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[4/5] w-full border border-border object-cover object-top"
              />
            </div>
            <div className="lg:col-span-7 lg:pl-6">
              <p className="editorial-eyebrow text-turquoise">Guide & Team</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">
                Andrey Ivanyuta & local instructors
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                Every route is accompanied by experienced local instructors based in
                Beloretsk. We coordinate transfers, accommodation options, and daily
                schedules in advance — with optional campfire evenings, local cuisine, or
                traditional Bashkir herbal banya.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Andrey holds one of the first mountain-guide licences issued in
                Bashkortostan and has spent about 30 years in the mountains. His
                credentials: 2nd category in mountaineering, participation in
                category A6 routes, and an ascent of <strong>Lenin Peak (7,134 m)</strong>{" "}
                in the Pamirs — the same rope work, done in half the air.
              </p>
              <div id="approach" className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
                <div>
                  <Compass className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Route checks</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Trail conditions and forecasts reviewed before every departure.
                  </p>
                </div>
                <div>
                  <Users className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Group pace</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Calm pacing so no traveler is ever left behind.
                  </p>
                </div>
                <div>
                  <ShieldCheck className="h-4 w-4 text-turquoise" />
                  <h3 className="mt-2 text-xl font-semibold">Clear terms</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Gear list, effort level, and terms agreed upfront.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gallery" className="bg-stone-surface py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <p className="editorial-eyebrow text-turquoise">Southern Urals Gallery</p>
            <h2 className="mt-2 mb-10 text-4xl font-semibold sm:text-5xl">
              Places & moments
            </h2>
            <PhotoGallery lang="en" />
          </div>
        </section>

        <FaqSection
          eyebrow="FAQ"
          heading="Before the trail"
          note="Practical details on departures, seasons, and weather. Reach out directly for tailored itineraries."
          items={FAQ_EN}
        />

        <section id="contacts" className="bg-graphite py-16 text-graphite-foreground sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="editorial-eyebrow text-sand">Start with a conversation</p>
              <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
                Plan your Southern Urals trip
              </h2>
              <p className="mt-4 max-w-xl text-base text-graphite-foreground/80">
                Reach out directly to discuss upcoming dates, group size, transfers, and
                route conditions.
              </p>
            </div>
            <div className="space-y-3 lg:col-span-5">
              <a
                href={CONTACTS.phonePrimaryHref}
                className="flex items-center justify-between border border-graphite-foreground/25 px-4 py-3 text-sm font-medium hover:border-turquoise-soft"
              >
                <span>{CONTACTS.phonePrimary}</span>
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={CONTACTS.vkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between bg-turquoise px-4 py-3 text-sm font-medium text-accent-foreground hover:bg-turquoise/90"
              >
                <span>VK · Andrey Ivanyuta</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/"
                className="inline-block pt-2 text-xs text-sand underline underline-offset-4"
              >
                Перейти на русскую версию
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang="en" />
    </div>
  );
}