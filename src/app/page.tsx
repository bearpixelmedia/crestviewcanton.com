import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CampusMap } from "@/components/CampusMap";
import { ContactForm } from "@/components/ContactForm";
import { GiveOnlineCta } from "@/components/GiveOnlineCta";
import { Hero } from "@/components/Hero";
import { HomeBanner } from "@/components/HomeBanner";
import { LiveStreamBanner } from "@/components/LiveStreamBanner";
import { PageShell } from "@/components/PageShell";
import { photos } from "@/lib/photos";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  path: "/",
  absoluteTitle: `${site.name} | Canton, NC`,
  description: site.description,
});

const pathways = [
  {
    title: "Worship Services",
    body: "Join us for uplifting worship services every Sunday. Experience the love of Christ as we come together in faith and fellowship.",
    href: "/plan-your-visit",
    cta: "Plan Your Visit",
    photo: photos.pathwayWorship,
  },
  {
    title: "Life Groups & SFU",
    body: "Deepen your understanding of the Word in Life Groups and Spiritual Formation University. Everyone is welcome.",
    href: "/adult-ministry",
    cta: "Adult Ministry",
    photo: photos.pathwayLifeGroups,
  },
  {
    title: "Events",
    body: "See our weekly rhythm, monthly groups, and Teachlife Radio, then join us for what’s happening this week.",
    href: "/events",
    cta: "See Events",
    photo: photos.pathwayEvents,
  },
  {
    title: "Serve / Volunteer",
    body: "Give your time to help others in our church and community. Volunteering is a beautiful way to serve while growing in faith.",
    href: "/serve",
    cta: "Get Started",
    photo: photos.pathwayServe,
  },
  {
    title: "Student Ministry",
    body: "Connect with other young people through Crestview Youth, worship, evangelism, missions, and fellowship.",
    href: "/student-ministry",
    cta: "Join Us",
    photo: photos.pathwayStudent,
  },
  {
    title: "Prayer",
    body: "Come together in prayer to support one another and seek God’s guidance. Share a request anytime.",
    href: "/prayer-requests",
    cta: "Prayer Requests",
    photo: photos.pathwayPrayer,
  },
] as const;

type HomeUpdate = {
  title: string;
  startsAt: string;
  expiresAt: string;
  when: string;
  description: string;
  location?: string;
  artwork?: { src: string; width: number; height: number };
};

const christmasWorshipExpiresAt = "2026-12-14T00:00:00-05:00";
const christmasGraphic = "/events/christmas-at-crestview-2026.webp";

const updates: readonly HomeUpdate[] = [
  {
    title: "In the Presence of the King",
    startsAt: "2026-12-13T19:00:00-05:00",
    expiresAt: christmasWorshipExpiresAt,
    when: "Sunday, December 13 at 7 p.m.",
    description: "Crestview Worship presents a Christmas program celebrating the greatest gift of all, Jesus Christ.",
    location: "Crestview Baptist Church, 3258 Pisgah Drive, Canton, NC 28716",
    artwork: {
      src: "/events/crestview-in-the-presence-of-the-king-2026.webp",
      width: 642,
      height: 803,
    },
  },
  {
    title: "Revolve Women",
    startsAt: "2026-12-14T18:00:00-05:00",
    expiresAt: "2026-12-15T00:00:00-05:00",
    when: "Monday, December 14 at 6 p.m.",
    description: "Revolve Women meets on the second Monday of each month.",
  },
  {
    title: "Christmas Eve Candlelight Service",
    startsAt: "2026-12-24T19:00:00-05:00",
    expiresAt: "2026-12-25T00:00:00-05:00",
    when: "Thursday, December 24 at 7 p.m.",
    description: "Everyone is welcome to join us for a candlelight service.",
    artwork: {
      src: "/events/crestview-christmas-eve-2026.webp",
      width: 1080,
      height: 1350,
    },
  },
];

async function getCurrentHomeUpdates() {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 900 });

  const now = Date.now();
  return {
    current: updates.filter(({ expiresAt }) => now < Date.parse(expiresAt)),
    showChristmasGraphic: now < Date.parse(christmasWorshipExpiresAt),
  };
}

async function HomeUpdates() {
  const { current, showChristmasGraphic } = await getCurrentHomeUpdates();
  if (current.length === 0) return null;

  return (
    <section
      aria-labelledby="home-updates-heading"
      className="border-b border-pine/10 bg-fog"
    >
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
        <h2 id="home-updates-heading" className="font-display text-3xl text-pine">
          Updates
        </h2>
        {showChristmasGraphic && (
          <a
            href={christmasGraphic}
            aria-label="View the full-size Christmas at Crestview graphic"
            className="mt-4 block overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy"
          >
            <Image
              src={christmasGraphic}
              alt=""
              width={1672}
              height={941}
              sizes="(min-width: 1152px) 1088px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              className="h-auto w-full"
            />
          </a>
        )}
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
          {current.map(({ title, startsAt, when, description, location, artwork }) => (
            <li key={startsAt} className="flex items-start gap-3 border-l-2 border-gold bg-paper px-4 py-3">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl text-pine">{title}</h3>
                <time dateTime={startsAt} className="mt-1 block text-sm font-semibold text-canopy">
                  {when}
                </time>
                <p className="mt-1 text-sm leading-relaxed text-ink/75">{description}</p>
                {location && <p className="mt-1 text-sm leading-relaxed text-ink/75">{location}</p>}
              </div>
              {artwork && (
                <a
                  href={artwork.src}
                  aria-label={`View full-size artwork for ${title}`}
                  className="w-20 shrink-0 overflow-hidden rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-canopy sm:w-24"
                >
                  <Image
                    src={artwork.src}
                    alt=""
                    width={artwork.width}
                    height={artwork.height}
                    sizes="(min-width: 640px) 96px, 80px"
                    className="h-auto w-full"
                  />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <PageShell hero>
      <LiveStreamBanner />
      <HomeBanner />
      <Hero />
      <HomeUpdates />

      <section className="relative overflow-hidden bg-paper">
        <div aria-hidden className="absolute inset-0 ridge" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:grid-cols-2 sm:px-8 lg:gap-20 lg:items-center">
          <div>
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-pine">
              Our Mission and Values
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/80">
              At Crestview Baptist Church, we are devoted to helping you walk
              with Jesus and grow in your faith. Our community values grace,
              truth, and discipleship, creating a place where everyone is
              welcomed and encouraged to deepen their spiritual journey with
              Christ.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              We aim to foster strong connections, not only with God but among
              each other. Our community mission is to REACH-EQUIP-SEND. We are a
              church that seeks to reach others with the gospel bringing them to
              faith in Jesus Christ...then equips them in the Scriptures as
              multiplying disciples of Jesus...then sends them back out to
              reproduce other disciples.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/80">
              At the heart of our mission is to serve others, reflecting the
              love of Christ in every action we take. Whether you’re seeking
              guidance, community, or simply a place to belong, you’ll find it
              here with us.
            </p>
            <Link
              href="/our-beliefs"
              className="mt-8 inline-flex text-sm font-semibold text-canopy underline-offset-4 hover:underline"
            >
              Explore Our Beliefs
            </Link>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-fog sm:aspect-auto sm:h-full sm:min-h-[400px]">
            <Image
              src={photos.fellowship.src}
              alt={photos.fellowship.alt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pine/35 to-transparent" />
          </div>
        </div>
      </section>

      <section className="bg-fog">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-pine">
              Ways to grow with us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/70">
              From gathered worship to serving neighbors, there’s a place for you
              at Crestview.
            </p>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {pathways.map((item) => (
              <article key={item.title} className="group flex flex-col">
                <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden bg-paper">
                  <Image
                    src={item.photo.src}
                    alt={item.photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] ${item.photo.objectClass}`}
                  />
                </div>
                <h3 className="font-display text-[1.65rem] leading-snug text-pine">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                  {item.body}
                </p>
                <Link
                  href={item.href}
                  className="mt-5 inline-flex text-sm font-semibold text-dawn-deep transition-colors hover:text-canopy"
                >
                  {item.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-canopy text-fog">
        <div
          aria-hidden
          className="absolute inset-0 grain opacity-[0.12] mix-blend-overlay"
        />
        <div className="relative mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
          <h2 className="font-display text-[clamp(2rem,4vw,2.85rem)] leading-[1.08] tracking-[-0.02em]">
            Join Us This Sunday for Worship
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist/90">
            Experience inspiring worship and uplifting fellowship with us.
            Whether you’re seeking answers or a community, we’re here to welcome
            you into a place of hope and encouragement.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/plan-your-visit"
              className="inline-flex rounded-sm bg-dawn px-6 py-3.5 text-sm font-semibold text-forest transition-transform hover:translate-y-[-1px] hover:bg-dawn-deep hover:text-fog"
            >
              Plan Your Visit
            </Link>
            <a
              href={site.giveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-sm border border-mist/40 px-6 py-3.5 text-sm font-medium text-fog transition-colors hover:bg-white/5"
            >
              Give Online
            </a>
          </div>
        </div>
      </section>

      <section className="bg-pine text-fog">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
            Life at Crestview
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-[clamp(2rem,4vw,2.75rem)] leading-[1.08] tracking-[-0.02em]">
            Stay connected with our church family
          </h2>
          <p className="mt-4 max-w-xl text-mist/80">
            Follow along on social for recent fellowship, Serve NC days, and
            Sunday gatherings, or browse our historical photo gallery.
          </p>
          <div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-soft hover:text-fog"
            >
              Follow on Facebook
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-soft hover:text-fog"
            >
              Instagram
            </a>
            <a
              href={site.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-soft hover:text-fog"
            >
              YouTube
            </a>
            <Link
              href="/photo-gallery"
              className="font-semibold text-mist/80 hover:text-fog"
            >
              Full gallery
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="font-display text-3xl text-pine sm:text-4xl">
              Stay Updated with Our Community
            </h2>
            <p className="mt-4 max-w-lg text-ink/75">
              Join our mailing list to receive updates, news, and encouraging
              messages from our church family. We’re excited to walk this
              journey of faith together with you!
            </p>
            <ContactForm
              intent="newsletter"
              fields={["email", "message"]}
              submitLabel="Join Us"
              className="mt-8 max-w-md"
            />
          </div>

          <div className="overflow-hidden rounded-sm bg-[color-mix(in_srgb,var(--color-fog)_88%,#9ec0d8)] ring-1 ring-pine/15 lg:grid lg:grid-cols-[minmax(14rem,0.85fr)_minmax(0,1.15fr)] lg:items-stretch">
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <h2 className="font-display text-3xl text-pine">Get in Touch</h2>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-canopy">Our Address</dt>
                    <dd className="mt-1 text-ink/75">{site.address.full}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-canopy">Phone Number</dt>
                    <dd className="mt-1">
                      <a
                        href={`tel:${site.phoneTel}`}
                        className="text-ink/75 hover:text-pine"
                      >
                        {site.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-canopy">Email Us</dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${site.email}`}
                        className="text-ink/75 hover:text-pine"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              <Link
                href="/contact"
                className="mt-8 inline-flex text-sm font-semibold text-dawn-deep hover:text-canopy"
              >
                Contact page
              </Link>
            </div>
            <CampusMap className="min-h-[280px] border-t border-pine/10 sm:min-h-[320px] lg:min-h-full lg:border-t-0 lg:border-l" />
          </div>
        </div>
      </section>

      <GiveOnlineCta
        tone="fog"
        lead="Partner with Crestview through secure online giving. Every gift helps us Reach, Equip, and Send."
      />
    </PageShell>
  );
}
