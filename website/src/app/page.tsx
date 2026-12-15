import type { Metadata } from "next";
import Link from "next/link";
import { DownloadLink } from "@/components/marketing/DownloadLink";
import { Orbit } from "@/components/marketing/Orbit";
import { PhoneHome } from "@/components/marketing/PhoneHome";

export const metadata: Metadata = {
  title: { absolute: "Rest & Rx | Wellness for the people who care" },
  description:
    "A physician-founded wellness app for healthcare professionals and students. Curated resources, exclusive perks, daily encouragement, and community that understands your life.",
};

const AUDIENCES = [
  {
    index: "01",
    title: "Healthcare professionals",
    body: "For the people showing up for patients and communities.",
    tone: "",
  },
  {
    index: "02",
    title: "Healthcare students",
    body: "For the next generation moving through demanding training.",
    tone: "rx-card-sand",
  },
  {
    index: "03",
    title: "Every specialty",
    body: "Nursing, medicine, dentistry, therapy, and more.",
    tone: "rx-card-mist",
  },
  {
    index: "04",
    title: "Every season",
    body: "You don't have to be burned out to belong.",
    tone: "rx-card-foam",
  },
];

const STATS = [
  {
    figure: "41.9%",
    label: "Physicians",
    detail: "At least one burnout symptom, 2023.",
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
    detail: "High emotional exhaustion in a review.",
    source: "Source: Journal of Evidence-Based Dental Practice",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="rx-section" style={{ paddingBottom: "3.5rem" }}>
        <div className="rx-wrap rx-hero-grid">
          <div>
            <p className="rx-kicker">Wellness for the people who care</p>
            <h1 className="rx-display">
              Healthcare takes care of everyone.
              <span className="rx-line rx-break">Rest &amp; Rx takes care of them.</span>
            </h1>
            <p className="rx-lead">
              A physician-founded wellness app for healthcare professionals and students.
              Curated resources, exclusive perks, daily encouragement, and community that
              understands your life.
            </p>
            <p className="rx-emphasis">
              Because caring for others shouldn&apos;t mean putting yourself last.
              <br />
              You deserve R &amp; R too.
            </p>
            <div className="rx-actions">
              <DownloadLink className="rx-btn" arrow>
                Download the app
              </DownloadLink>
              <Link className="rx-textlink" href="/why">
                Why Rest &amp; Rx →
              </Link>
            </div>
          </div>
          <Orbit
            caption="Pause · Breathe · Begin again"
            notes={[
              { text: "A little space for you", place: "upper-left" },
              { text: "Care for the person behind the profession", place: "lower-right" },
            ]}
            core={<PhoneHome />}
          />
        </div>
      </section>

      <section className="rx-section rx-band-mist">
        <div className="rx-wrap rx-split">
          <div>
            <p className="rx-kicker">Let&apos;s name the reality</p>
            <h2 className="rx-display">
              Healthcare asks a lot <span className="rx-line">from the people in it.</span>
            </h2>
          </div>
          <div className="rx-prose">
            <p>Long shifts. Short staffing. Emotional exhaustion. Difficult outcomes.</p>
            <p>
              Taking care of yourself became the thing you squeezed in after taking care of
              everyone else. We don&apos;t think that&apos;s sustainable.
            </p>
            <p className="rx-emphasis">That&apos;s why we created Rest &amp; Rx.</p>
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap">
          <div className="rx-section-head-center">
            <p className="rx-kicker rx-kicker-center">There&apos;s a place for you here</p>
            <h2 className="rx-display">
              Who is Rest &amp; Rx <span className="rx-line">for?</span>
            </h2>
          </div>
          <div className="rx-card-grid">
            {AUDIENCES.map((item) => (
              <article key={item.index} className={`rx-card ${item.tone}`}>
                <span className="rx-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-band-quiet">
        <div className="rx-wrap">
          <p className="rx-kicker">The why behind the work</p>
          <h2 className="rx-display">
            Burnout isn&apos;t a personal failure.
            <br />
            <span className="rx-ombre">It&apos;s a system problem.</span>
          </h2>
          <p className="rx-lead">
            Behind every statistic is a person. These figures point to a real need for support.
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
          <p className="rx-disclaimer">
            Different audiences and populations. These figures aren&apos;t direct comparisons.
            Cited data measures emotional exhaustion, burnout symptoms, or intent to leave.
          </p>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap" style={{ maxWidth: 760 }}>
          <h2 className="rx-display">
            Care that meets you <span className="rx-line">where you are.</span>
          </h2>
          <p className="rx-lead">
            Wellness resources. Exclusive perks. Daily encouragement. Supportive community.
          </p>
          <div className="rx-actions">
            <Link className="rx-btn" href="/why">
              Why we do what we do
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
