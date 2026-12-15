import type { Metadata } from "next";
import Link from "next/link";
import { DownloadLink } from "@/components/marketing/DownloadLink";
import { Orbit } from "@/components/marketing/Orbit";

export const metadata: Metadata = {
  title: "Community",
  description:
    "A place for healthcare workers to connect, share, and feel less alone — inside the Rest & Rx app.",
};

const TOPIC_GROUPS = [
  {
    label: "Your practice",
    items: ["Nursing", "Medicine", "Students", "Specialties"],
  },
  {
    label: "Your days",
    items: ["Shift work", "Career", "Burnout"],
  },
  {
    label: "Your life",
    items: ["Fitness", "Travel", "Faith", "Lifestyle", "Finances"],
  },
];

export default function CommunityPage() {
  return (
    <>
      <section className="rx-section">
        <div className="rx-wrap rx-hero-grid">
          <div>
            <p className="rx-kicker">Rest &amp; Rx community</p>
            <h1 className="rx-display">
              You don&apos;t have to explain healthcare to people who{" "}
              <span className="rx-line">live it.</span>
            </h1>
            <p className="rx-lead">
              A place to connect, share, and feel less alone — in the app.
            </p>
          </div>
          <Orbit
            core={<>Community that gets it.</>}
            notes={[
              { text: "Nursing", place: "top" },
              { text: "Medicine", place: "right" },
              { text: "Shift work", place: "lower-right" },
              { text: "Students", place: "bottom" },
              { text: "Wellness", place: "left" },
            ]}
          />
        </div>
      </section>

      <section className="rx-section" style={{ paddingTop: 0 }}>
        <div className="rx-wrap rx-find">
          <div className="rx-topic-sheet" role="group" aria-label="Community topics">
            {TOPIC_GROUPS.map((group) => (
              <div key={group.label} className="rx-topic-group">
                <p>{group.label}</p>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rx-find-copy">
            <p className="rx-kicker">Find your people</p>
            <h2 className="rx-display">
              Every part of your life <span className="rx-line">has a place here.</span>
            </h2>
            <p className="rx-lead">
              Connect around what matters to you — from your specialty to your shift schedule,
              wellness goals, and life outside the hospital.
            </p>
            <div className="rx-actions">
              <DownloadLink className="rx-btn" arrow>
                Join the community
              </DownloadLink>
            </div>
            <p className="rx-role">The community lives inside the app.</p>
          </div>
        </div>
      </section>

      <section className="rx-section rx-band-quiet">
        <div className="rx-wrap">
          <p className="rx-kicker">Get involved</p>
          <h2 className="rx-display rx-display-light">
            Bring what you know.
            <br />
            <span className="rx-ombre">Help others feel supported.</span>
          </h2>
          <div className="rx-grid-2" style={{ marginTop: "2rem" }}>
            <article className="rx-offer">
              <span className="rx-offer-index">01 · Ambassador</span>
              <h3>Become an ambassador</h3>
              <p>
                For healthcare professionals who want to represent Rest &amp; Rx and help more
                people find their community.
              </p>
              <Link className="rx-card-link" href="/partner?type=ambassador">
                Become an ambassador →
              </Link>
            </article>
            <article className="rx-offer">
              <span className="rx-offer-index">02 · Expert contributor</span>
              <h3>Become an expert contributor</h3>
              <p>
                For clinicians, therapists, and other experts who contribute trusted education and
                resources.
              </p>
              <Link className="rx-card-link" href="/partner?type=expert">
                Share your expertise →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap" style={{ maxWidth: 720 }}>
          <p className="rx-kicker">You belong here</p>
          <h2 className="rx-display">
            Find support for the <span className="rx-line">whole of who you are.</span>
          </h2>
          <p className="rx-lead">Connect with healthcare workers who understand your world.</p>
          <div className="rx-actions">
            <DownloadLink className="rx-btn" arrow>
              Get the app
            </DownloadLink>
          </div>
        </div>
      </section>
    </>
  );
}
