import type { Metadata } from "next";
import { DownloadLink } from "@/components/marketing/DownloadLink";

export const metadata: Metadata = {
  title: "Why Rest & Rx",
  description:
    "Wellness should be practical, supported, and part of the profession — not one more thing to do alone.",
};

const SIGNS = [
  {
    index: "01",
    title: "Exhaustion",
    body: "Feeling depleted of energy. Chronic work stress.",
  },
  {
    index: "02",
    title: "Cynicism / mental distance",
    body: "Feeling detached or negative about work. Chronic work stress.",
  },
  {
    index: "03",
    title: "Reduced professional efficacy",
    body: "Feeling less effective in your role. Chronic work stress.",
  },
];

const PRESSURES = [
  {
    index: "01",
    title: "Workload",
    body: "Long shifts, high patient volumes, and inadequate staffing.",
  },
  {
    index: "02",
    title: "Administrative burden",
    body: "Documentation, inboxes, prior authorizations, and bureaucracy.",
  },
  {
    index: "03",
    title: "Lack of control",
    body: "Little autonomy over schedules, workflow, or working conditions.",
  },
  {
    index: "04",
    title: "Emotional load",
    body: "Death, trauma, difficult conversations, and carrying patients home.",
  },
  {
    index: "05",
    title: "Work-life conflict",
    body: "Healthcare keeps making demands after you leave work.",
  },
  {
    index: "06",
    title: "Moral distress",
    body: "Knowing what patients need but facing a system constraint.",
  },
  {
    index: "07",
    title: "Lack of recognition",
    body: "Giving everything and still feeling unseen.",
  },
  {
    index: "08",
    title: "Culture",
    body: "The expectation that exhaustion means commitment.",
  },
];

const STATS = [
  {
    figure: "41.9%",
    label: "Physicians",
    detail: "Burnout symptoms in 2023.",
    source: "Source: AMA",
  },
  {
    figure: "32%",
    label: "Nurses",
    detail: "Planned to leave their current role.",
    source: "Source: AMN Healthcare",
  },
  {
    figure: "46%",
    label: "Women physicians",
    detail: "Burnout symptoms. 37% of men.",
    source: "Source: AMA",
  },
  {
    figure: "25%",
    label: "Dentists",
    detail: "High emotional exhaustion.",
    source: "Source: Journal of Evidence-Based Dental Practice",
  },
];

export default function WhyPage() {
  return (
    <>
      <section className="rx-section" style={{ paddingBottom: "3rem" }}>
        <div className="rx-wrap" style={{ maxWidth: 860 }}>
          <p className="rx-kicker">Why Rest &amp; Rx exists</p>
          <h1 className="rx-display">
            Because healthcare workers shouldn&apos;t have to break{" "}
            <span className="rx-line">themselves to care for others.</span>
          </h1>
          <p className="rx-lead">
            Wellness should be practical, supported, and part of the profession.
            Not one more thing to do alone.
          </p>
        </div>
      </section>

      <section className="rx-section" style={{ paddingTop: 0, paddingBottom: "2.75rem" }}>
        <div className="rx-wrap">
          <div className="rx-sign-intro">
            <p className="rx-kicker">What is burnout?</p>
            <h2 className="rx-display">
              A response to chronic <span className="rx-line">workplace stress.</span>
            </h2>
            <p className="rx-lead">
              The World Health Organization defines burnout as a syndrome resulting from
              chronic workplace stress that has not been successfully managed.
            </p>
          </div>
          <div className="rx-sign-row">
            {SIGNS.map((item) => (
              <article key={item.index} className="rx-sign">
                <span className="rx-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-band-quiet" style={{ paddingTop: "1.5rem" }}>
        <div className="rx-wrap">
          <p className="rx-kicker">What leads to burnout?</p>
          <h2 className="rx-display rx-display-light">It&apos;s the accumulation.</h2>
          <p className="rx-lead">These pressures add up over time.</p>
          <div className="rx-pressure-grid">
            {PRESSURES.map((item) => (
              <article key={item.index} className="rx-pressure">
                <span>{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className="rx-closing">
            <p className="rx-kicker">The numbers reflect real people</p>
            <p className="rx-lead" style={{ marginTop: 0 }}>
              Different outcomes. Different populations. A shared need for support.
            </p>
            <div className="rx-stat-grid">
              {STATS.map((stat) => (
                <article key={stat.label} className="rx-stat">
                  <strong>{stat.figure}</strong>
                  <b>{stat.label}</b>
                  <p>{stat.detail}</p>
                  <span className="rx-source">{stat.source}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap rx-split">
          <div>
            <p className="rx-kicker">So why another wellness app?</p>
            <h2 className="rx-display">
              Something practical that <span className="rx-line">understands your life.</span>
            </h2>
          </div>
          <div>
            <p className="rx-lead" style={{ marginTop: 0 }}>
              A reset between shifts. A community when you&apos;re lonely. A resource after a
              difficult outcome. Perks that help. Encouragement that understands healthcare.
            </p>
            <div className="rx-actions">
              <DownloadLink className="rx-btn" arrow>
                See what we built
              </DownloadLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
