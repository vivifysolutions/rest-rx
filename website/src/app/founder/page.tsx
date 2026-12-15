import type { Metadata } from "next";
import { FaHeart, FaMicrophone, FaUserMd } from "react-icons/fa";
import { DownloadLink } from "@/components/marketing/DownloadLink";
import { FounderMark } from "@/components/marketing/Orbit";
import { FOUNDER_URL } from "@/lib/marketing-links";

export const metadata: Metadata = {
  title: "About the Founder",
  description:
    "Meet Dr. Helene Okpere, emergency medicine physician and founder of Rest & Rx.",
};

const CREDS = [
  {
    icon: FaUserMd,
    title: "Board-certified Emergency Medicine physician",
    body: "Practicing physician with firsthand experience navigating emergency medicine.",
  },
  {
    icon: FaMicrophone,
    title: "Speaker and healthcare advocate",
    body: "Advocating on healthcare worker well-being, burnout, and the future of healthcare.",
  },
  {
    icon: FaHeart,
    title: "Founder of Rest & Rx",
    body: "Building a wellness platform for healthcare professionals and students.",
  },
];

const PURPOSES = [
  {
    index: "01",
    title: "Practical support",
    body: "Wellness tools designed around healthcare life.",
  },
  {
    index: "02",
    title: "A stronger community",
    body: "Connection with people who understand.",
  },
  {
    index: "03",
    title: "A culture shift",
    body: "Self-care as a part of sustainable care.",
  },
];

export default function FounderPage() {
  return (
    <>
      <section className="rx-section">
        <div className="rx-wrap rx-hero-grid">
          <div>
            <p className="rx-kicker">About the founder</p>
            <h1 className="rx-display">
              Meet Dr. Helene <span className="rx-line">Okpere.</span>
            </h1>
            <p className="rx-role">Emergency medicine physician. Founder. Wellness advocate.</p>
            <blockquote className="rx-quote">
              “I didn&apos;t build Rest &amp; Rx because I had healthcare figured out. I built it
              because I know what it feels like to be exhausted by it.”
            </blockquote>
          </div>
          <FounderMark />
        </div>
      </section>

      <section className="rx-section" style={{ paddingTop: 0 }}>
        <div className="rx-wrap rx-split rx-split-top">
          <div>
            <p className="rx-kicker">The work and the experience</p>
            <h2 className="rx-display">
              Physician.
              <br />
              Advocate.
            </h2>
            <p className="rx-lead">Building care for the people behind the profession.</p>
          </div>
          <ul className="rx-creds">
            {CREDS.map((item) => (
              <li key={item.title} className="rx-cred">
                <item.icon aria-hidden="true" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rx-section rx-band-tide">
        <div className="rx-wrap">
          <div className="rx-story">
            <p className="rx-kicker">My story</p>
            <h2 className="rx-display">
              I knew medicine was a calling{" "}
              <span className="rx-line">long before I became a doctor.</span>
            </h2>
            <div className="rx-prose" style={{ marginTop: "1.5rem" }}>
              <p>
                During college, a medical mission trip to Ghana solidified my desire to become a
                physician.
              </p>
              <p>After graduation, I worked as a medical scribe and discovered emergency medicine.</p>
              <p>
                Then came medical school and residency during COVID. We worked through enormous
                uncertainty, fear, and relentless emotional demands. I eventually reached a breaking
                point and had to face that I wasn&apos;t taking care of myself.
              </p>
              <p>
                As an attending, I realized it wasn&apos;t just me. Healthcare workers felt exhausted,
                overwhelmed, and disconnected from the lives they wanted outside work. At a wellness
                event with FIGS, I heard how deeply people needed connection, community, and room to
                prioritize themselves.
              </p>
              <p>
                That&apos;s how Rest &amp; Rx began: people who spend their lives caring for others
                deserve to feel cared for, too. My hope is to help make caring for yourself part of
                how we sustain this work.
              </p>
            </div>
            <p className="rx-emphasis">I built this for us. Come be part of it.</p>
            <div className="rx-actions">
              <DownloadLink className="rx-btn" arrow>
                Download the app
              </DownloadLink>
              <a className="rx-textlink" href={FOUNDER_URL} target="_blank" rel="noopener noreferrer">
                More about Dr. Helene →
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap">
          <p className="rx-kicker">The purpose</p>
          <h2 className="rx-display" style={{ maxWidth: 720 }}>
            Care for the people who <span className="rx-line">care for everyone else.</span>
          </h2>
          <div className="rx-grid-3" style={{ marginTop: "2rem" }}>
            {PURPOSES.map((item) => (
              <article key={item.index} className="rx-card">
                <span className="rx-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
