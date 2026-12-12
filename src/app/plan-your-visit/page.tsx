import { Suspense } from "react";
import { ChurchCenterNote } from "@/components/ChurchCenterNote";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Plan Your Visit",
  description:
    "Plan your Sunday visit to Crestview Baptist Church in Canton, NC. Life Groups at 9:30 AM, Morning Worship at 10:45 AM on Pisgah Drive.",
  path: "/plan-your-visit",
});

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

async function VisitContact({ searchParams }: Pick<PageProps<"/plan-your-visit">, "searchParams">) {
  const params = await searchParams;
  const tags: string[] = [];
  for (const key of campaignKeys) {
    const raw = params[key];
    const value = (Array.isArray(raw) ? raw[0] : raw)?.trim();
    if (value) tags.push(key + "=" + value.replace(/\s+/g, " ").slice(0, 256));
  }

  return (
    <ContactForm
      intent="visit"
      emailBody={tags.length ? "\r\n\r\nCampaign tags\r\n" + tags.join("\r\n") : undefined}
      submitLabel="Send visit note"
      className="mt-6"
    />
  );
}

export default function PlanYourVisitPage({ searchParams }: PageProps<"/plan-your-visit">) {
  return (
    <PageShell>
      <PageHero
        eyebrow="Plan Your Visit"
        title="We’re saving you a seat."
        lead="Welcome! If you are looking for a church home or simply exploring faith, we would love for you to visit Crestview Baptist Church. Take a few moments to learn what to expect, then join us this Sunday."
      />

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-pine">
                What to Expect on Sunday
              </h2>
              <p className="mt-4 text-ink/75 leading-relaxed">
                When you arrive, check in at our welcome center. Staff and
                greeters can help you find the right classrooms and seating.
                Please let our team know about any allergies or special needs
                for children. Come as you are, our focus is loving God and
                loving people.
              </p>

              <h3 className="mt-10 font-display text-2xl text-pine">
                Visiting With Kids?
              </h3>
              <p className="mt-3 text-ink/75 leading-relaxed">
                We love the little ones, and we&apos;re all in for helping
                children and families grow in Jesus. Nursery (Birth–2) is
                available during Life Groups and Morning Worship. Children&apos;s
                Church classes, Nursery, PreK – 1st Grade, and 2nd–3rd Grade , 
                meet during Morning Worship.
              </p>
            </div>

            <div className="bg-fog px-6 py-8 sm:px-8">
              <h2 className="font-display text-2xl text-pine">Sunday Schedule</h2>
              <ul className="mt-5 space-y-3">
                {site.schedule.sunday.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-pine/10 pb-3 text-sm"
                  >
                    <span className="text-ink/80">{row.label}</span>
                    <span className="shrink-0 font-semibold text-canopy">
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 font-display text-xl text-pine">
                Wednesday Evenings
              </h3>
              <ul className="mt-4 space-y-3">
                {site.schedule.wednesday.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-pine/10 pb-3 text-sm"
                  >
                    <span className="text-ink/80">{row.label}</span>
                    <span className="shrink-0 font-semibold text-canopy">
                      {row.time}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-ink/70">
                Check{" "}
                <a
                  href={site.churchCenter.announcements}
                  className="font-semibold text-canopy underline-offset-2 hover:underline"
                >
                  Church Center Announcements
                </a>{" "}
                for special service notices and the{" "}
                <a
                  href={site.churchCenter.calendar}
                  className="font-semibold text-canopy underline-offset-2 hover:underline"
                >
                  calendar
                </a>{" "}
                for scheduled events.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-12 border-t border-pine/10 pt-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-pine">Find Us</h2>
              <p className="mt-3 text-ink/75">
                {site.address.full}
                <br />
                <a
                  href={`tel:${site.phoneTel}`}
                  className="font-semibold text-canopy"
                >
                  {site.phone}
                </a>{" "}
                ·{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-canopy"
                >
                  {site.email}
                </a>
              </p>
              <p className="mt-8 text-ink/80">
                Join us this Sunday, Morning Worship begins at 10:45 AM. Life
                Groups meet at 9:30 AM. There&apos;s a place here for you.
              </p>
            </div>
            <div>
              <h2 className="font-display text-3xl text-pine">
                Tell us you&apos;re coming
              </h2>
              <p className="mt-3 text-sm text-ink/70">
                Optional, drop a note so we can greet you and help with kids
                check-in.
              </p>
              <Suspense fallback={null}>
                <VisitContact searchParams={searchParams} />
              </Suspense>
              <p className="mt-5 text-sm leading-relaxed text-ink/60">
                This note goes to the church office. Classes and events you can
                sign up for are listed in{" "}
                <a
                  href={site.churchCenter.registrations}
                  className="font-semibold text-canopy underline-offset-2 hover:underline"
                >
                  Church Center
                </a>
                .
              </p>
              <ChurchCenterNote className="mt-3" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
