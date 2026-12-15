import type { Metadata } from "next";
import Link from "next/link";
import { FaHeart, FaLeaf, FaPlane, FaSpa, FaUtensils } from "react-icons/fa";
import { FaBrain } from "react-icons/fa6";
import { DownloadLink } from "@/components/marketing/DownloadLink";

export const metadata: Metadata = {
  title: "Marketplace",
  description:
    "Wellness perks made for healthcare workers, from brands that believe caregivers deserve to be cared for too.",
};

const PERKS = [
  {
    index: "01",
    title: "Mental wellness",
    body: "Support that makes caring for your mind feel more accessible.",
    icon: FaBrain,
    tone: "rx-card-sand",
  },
  {
    index: "02",
    title: "Fitness and movement",
    body: "Ways to move, reset, and feel at home in your body.",
    icon: FaHeart,
    tone: "",
  },
  {
    index: "03",
    title: "Beauty and self-care",
    body: "Small rituals and thoughtful perks, made for you.",
    icon: FaSpa,
    tone: "rx-card-foam",
  },
  {
    index: "04",
    title: "Travel and experiences",
    body: "More room for the moments that make life feel full.",
    icon: FaPlane,
    tone: "",
  },
  {
    index: "05",
    title: "Food and lifestyle",
    body: "Everyday finds to bring a little ease to your day.",
    icon: FaUtensils,
    tone: "rx-card-sand",
  },
  {
    index: "06",
    title: "Wellness experiences",
    body: "Discover restorative experiences and time together.",
    icon: FaLeaf,
    tone: "rx-card-mist",
  },
];

const PARTNER_TYPES = [
  { title: "Marketplace partner", body: "Offer an exclusive discount or perk." },
  { title: "Featured partner", body: "Get elevated visibility in the app." },
  { title: "Event partner", body: "Support Rest & Rx gatherings." },
  { title: "Wellness box partner", body: "Thoughtful products for caregivers." },
  { title: "Retreat partner", body: "Create restorative getaways." },
  { title: "Campaign / custom", body: "Build something partnership-led." },
];

const PATHS = [
  { href: "/partner?type=brand_partner", label: "Partnerships" },
  { href: "/marketplace", label: "Marketplace" },
  { href: "/events", label: "Events" },
  { href: "/events#retreats", label: "Retreats" },
  { href: "/partner?type=brand_partner", label: "Campaigns" },
];

export default function MarketplacePage() {
  return (
    <>
      <section className="rx-section">
        <div className="rx-wrap" style={{ maxWidth: 820 }}>
          <p className="rx-kicker">Marketplace and partners</p>
          <h1 className="rx-display">
            Wellness perks, made <span className="rx-line">for healthcare workers.</span>
          </h1>
          <p className="rx-lead">
            We partner with brands that believe healthcare workers deserve to be cared for, too.
            Explore curated offers inside the Rest &amp; Rx app.
          </p>
          <div className="rx-actions">
            <Link className="rx-btn" href="/partner?type=brand_partner">
              Become a partner <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="rx-section" style={{ paddingTop: 0 }}>
        <div className="rx-wrap">
          <p className="rx-kicker">Explore the marketplace</p>
          <h2 className="rx-display">Perks for your whole self.</h2>
          <div className="rx-grid-3" style={{ marginTop: "2rem" }}>
            {PERKS.map((item) => (
              <article key={item.index} className={`rx-perk ${item.tone}`}>
                <div className="rx-perk-icon" aria-hidden="true">
                  <item.icon />
                </div>
                <span className="rx-perk-index">Category {item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <DownloadLink className="rx-card-link" arrow>
                  Available in the Rest &amp; Rx app
                </DownloadLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-band-quiet">
        <div className="rx-wrap">
          <div className="rx-split rx-split-top">
            <h2 className="rx-display rx-display-light">
              Support the people who <span className="rx-ombre">care for everyone else.</span>
            </h2>
            <p className="rx-lead" style={{ marginTop: 0 }}>
              Reach healthcare professionals who actively value wellness. Create perks, events, and
              experiences with a purpose.
            </p>
          </div>
          <div className="rx-grid-3" style={{ marginTop: "2rem" }}>
            {PARTNER_TYPES.map((item) => (
              <article key={item.title} className="rx-offer">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap" style={{ maxWidth: 760 }}>
          <p className="rx-kicker">Let&apos;s build something good</p>
          <h2 className="rx-display">
            Your brand can help <span className="rx-line">healthcare workers thrive.</span>
          </h2>
          <p className="rx-lead">Ready to support the people who care for everyone?</p>
          <div className="rx-actions">
            <Link className="rx-btn" href="/partner?type=brand_partner">
              Become a partner <span aria-hidden="true">→</span>
            </Link>
          </div>
          <p className="rx-mini-links">
            {PATHS.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
