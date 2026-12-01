import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Crestview Baptist Church in Canton, NC handles information on its website and in the Crestview Baptist app.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        title="Privacy Policy"
        lead="How Crestview Baptist Church in Canton, NC handles information when you use our website or the Crestview Baptist app."
      />

      <div className="mx-auto max-w-3xl space-y-10 px-5 py-12 leading-relaxed text-ink/80 sm:px-8 sm:py-16 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:text-pine [&_p]:mt-4 [&_a]:font-semibold [&_a]:text-canopy [&_a]:underline [&_a]:underline-offset-2">
        <section>
          <h2>Website forms and messages</h2>
          <p>
            We use the information you provide to respond to messages and
            prayer requests, plan visits, follow up about volunteering, and
            send church updates when you sign up for them. Depending on the
            form, this may include your name, email address, phone number, and
            your message or notes.
          </p>
          <p>
            When website forms are enabled, your browser sends the information
            you submit to{" "}
            <a href="https://formspree.io/legal/privacy-policy/">Formspree</a>{" "}
            for processing. Contact the church office directly for sensitive
            prayer requests or to confirm that a message reached us.
          </p>
        </section>

        <section>
          <h2>Church Center and the Crestview app</h2>
          <p>
            The Crestview app loads the Canton church’s Church Center calendar,
            groups, and registrations inside the app. The website also links to
            those pages. Planning Center hosts Church Center and handles sign-in,
            group requests, and registration forms. If you use those features,
            Planning Center processes information you enter, such as your email
            address and registration details. The church uses those details to
            manage groups, events, and signups.
          </p>
          <p>
            Planning Center may receive browser or device details and information
            about your activity on Church Center. It may use cookies or similar
            storage to keep you signed in. See the{" "}
            <a href="https://www.planningcenter.com/privacy">
              Planning Center Privacy Notice
            </a>{" "}
            for its handling of information.
          </p>
        </section>

        <section>
          <h2>Website hosting, analytics, and embeds</h2>
          <p>
            Vercel hosts our site and may process request information such as
            your IP address and browser details to deliver and operate the site.
            When Google Analytics is enabled, it may use cookies to measure
            visits and interactions so we can understand how visitors use the site.
          </p>
          <p>
            Pages with an OpenStreetMap campus map or an embedded YouTube
            livestream connect to those services. Their providers may receive
            information such as your IP address and browser details when the
            content loads.
          </p>
        </section>

        <section>
          <h2>Online giving and external links</h2>
          <p>
            Online giving links take you to Vanco, which handles the payment
            information you enter on its giving site. See the{" "}
            <a href="https://www.vancopayments.com/privacy">Vanco Privacy Policy</a>.
            Linked services such as Google Maps and social media platforms
            handle information according to their own privacy policies.
          </p>
        </section>

        <section>
          <h2>Privacy questions and requests</h2>
          <p>
            Contact the church office to ask about information you have shared,
            request a correction or deletion, or stop receiving church updates.
          </p>
          <address className="mt-4 not-italic">
            {site.name}
            <br />
            {site.address.full}
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            <a href={`tel:${site.phoneTel}`}>{site.phone}</a>
          </address>
        </section>
      </div>
    </PageShell>
  );
}
