import type { IconType } from "react-icons";
import {
  IoArrowForward,
  IoBookmarkOutline,
  IoBookOutline,
  IoBulbOutline,
  IoCalendarOutline,
  IoChatbubbleOutline,
  IoChatbubblesOutline,
  IoChevronDown,
  IoCompassOutline,
  IoCreateOutline,
  IoFlagOutline,
  IoFlame,
  IoFlowerOutline,
  IoHome,
  IoLeafOutline,
  IoMoonOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoPricetagOutline,
  IoSearch,
  IoSearchOutline,
  IoSparklesOutline,
} from "react-icons/io5";

const APP_TABS = [
  { label: "Home", icon: IoHome },
  { label: "Discover", icon: IoSearchOutline },
  { label: "Community", icon: IoPeopleOutline },
  { label: "Wellness", icon: IoFlowerOutline },
  { label: "Profile", icon: IoPersonOutline },
] as const;

function AppPhone({
  active,
  label,
  children,
}: {
  active: (typeof APP_TABS)[number]["label"];
  label: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="rx-shot">
      <div className="rx-phone-bezel">
        <div className="rx-phone-screen">
          <span className="rx-phone-island" aria-hidden="true" />
          <div className="rx-shot-body">{children}</div>
          <div className="rx-phone-tabs" aria-hidden="true">
            {APP_TABS.map((tab) => (
              <span key={tab.label} className={tab.label === active ? "is-active" : undefined}>
                <tab.icon />
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function SubTabs({
  tabs,
  active,
}: {
  tabs: { label: string; icon: IconType; from: string; to: string }[];
  active: string;
}) {
  return (
    <div className="rx-subtabs" aria-hidden="true">
      {tabs.map((tab) => (
        <div key={tab.label} className={tab.label === active ? "rx-subtab is-on" : "rx-subtab"}>
          <i style={{ background: `linear-gradient(180deg, ${tab.from}, ${tab.to})` }}>
            <tab.icon />
          </i>
          <span>{tab.label}</span>
        </div>
      ))}
    </div>
  );
}

const DISCOVER_TABS = [
  { label: "Discounts", icon: IoPricetagOutline, from: "#cfe0c3", to: "#95b8d1" },
  { label: "Events", icon: IoCalendarOutline, from: "rgba(160,204,238,0.45)", to: "rgba(254,169,162,0.45)" },
  { label: "Resources", icon: IoBookOutline, from: "rgba(188,240,252,0.55)", to: "rgba(242,212,233,0.55)" },
  { label: "Retreats", icon: IoLeafOutline, from: "rgba(248,227,202,0.45)", to: "rgba(246,173,136,0.45)" },
];

const COMMUNITY_TABS = [
  { label: "Forums", icon: IoChatbubblesOutline, from: "#cfe0c3", to: "#95b8d1" },
  { label: "My Groups", icon: IoPeopleOutline, from: "rgba(160,204,238,0.45)", to: "rgba(254,169,162,0.45)" },
  { label: "Discover", icon: IoCompassOutline, from: "rgba(188,240,252,0.55)", to: "rgba(242,212,233,0.55)" },
];

const WELLNESS_TABS = [
  { label: "Check-in", icon: IoCreateOutline, from: "#a0ccee", to: "#fea9a2" },
  { label: "Insights", icon: IoBulbOutline, from: "rgba(188,240,252,0.55)", to: "rgba(242,212,233,0.55)" },
  { label: "Goals", icon: IoFlagOutline, from: "rgba(248,227,202,0.45)", to: "rgba(246,173,136,0.45)" },
  { label: "Affirmations", icon: IoPeopleOutline, from: "#e6eaf5", to: "#e6eaf5" },
];

export function PhoneShots() {
  return (
    <div className="rx-shot-row">
      <AppPhone active="Discover" label="Discover">
        <SubTabs tabs={DISCOVER_TABS} active="Discounts" />
        <div className="rx-shot-search">
          <IoSearch aria-hidden="true" />
          Search discounts
        </div>
        <div className="rx-shot-filters">
          <span>
            Category <IoChevronDown aria-hidden="true" />
          </span>
          <span>
            All locations <IoChevronDown aria-hidden="true" />
          </span>
        </div>
        <p className="rx-shot-section">Featured Discounts</p>
        <article className="rx-deal">
          <div className="rx-deal-photo">
            <img src="/events/reset.jpg" alt="" />
            <span className="rx-deal-badge">
              <IoPricetagOutline aria-hidden="true" />
              20% off
            </span>
            <IoBookmarkOutline className="rx-deal-save" aria-hidden="true" />
          </div>
          <b>Coastal reset weekend</b>
        </article>
        <div className="rx-shot-head">
          <p>Near you</p>
          <span>See all</span>
        </div>
        <article className="rx-deal-row">
          <img src="/events/meetup.jpg" alt="" />
          <div>
            <b>Evening unwind</b>
            <small>15% off</small>
          </div>
          <IoBookmarkOutline aria-hidden="true" />
        </article>
        <div className="rx-shot-head">
          <p>All Discounts</p>
        </div>
        <article className="rx-deal-row">
          <span className="rx-deal-swatch" aria-hidden="true">
            <IoPricetagOutline />
          </span>
          <div>
            <b>Member massage</b>
            <small>Free with Gold</small>
          </div>
          <IoBookmarkOutline aria-hidden="true" />
        </article>
      </AppPhone>

      <AppPhone active="Community" label="Community">
        <SubTabs tabs={COMMUNITY_TABS} active="Forums" />
        <div className="rx-shot-hero">
          <span aria-hidden="true">
            <IoSparklesOutline />
          </span>
          <div>
            <b>Expert conversations</b>
            <p>Thoughtful discussions led by wellness professionals</p>
          </div>
        </div>
        <article className="rx-forum">
          <img src="/events/meetup.jpg" alt="" />
          <div>
            <small>Nursing</small>
            <b>A long shift, and a place that gets it</b>
            <p>
              <i aria-hidden="true">A</i>
              Alex · 2h ago
              <em>
                <IoChatbubbleOutline aria-hidden="true" />6
              </em>
            </p>
          </div>
        </article>
        <article className="rx-forum">
          <div className="rx-forum-ph" aria-hidden="true">
            <IoChatbubblesOutline />
          </div>
          <div>
            <small>Medicine</small>
            <b>What actually helps after a hard week</b>
            <p>
              <i aria-hidden="true">S</i>
              Sam · 5h ago
              <em>
                <IoChatbubbleOutline aria-hidden="true" />3
              </em>
            </p>
          </div>
        </article>
        <article className="rx-group-row">
          <span aria-hidden="true">
            <IoPeopleOutline />
          </span>
          <div>
            <small>Nursing</small>
            <b>Night shift circle</b>
            <p>128 members · Active today</p>
          </div>
        </article>
      </AppPhone>

      <AppPhone active="Wellness" label="Wellness">
        <SubTabs tabs={WELLNESS_TABS} active="Check-in" />
        <p className="rx-feel">How are you feeling today?</p>
        <p className="rx-feel-sub">Scroll to choose another emotion</p>
        <div className="rx-moods" aria-hidden="true">
          <figure>
            <img src="/moods/anxious.png" alt="" />
            <figcaption>Anxious</figcaption>
          </figure>
          <figure className="is-on">
            <img src="/moods/peaceful.png" alt="" />
            <figcaption>Peaceful</figcaption>
          </figure>
          <figure>
            <img src="/moods/hopeful.png" alt="" />
            <figcaption>Hopeful</figcaption>
          </figure>
        </div>
        <p className="rx-tap">Tap on emotion</p>
        <div className="rx-checkin">Check in today</div>
        <div className="rx-quick">
          <span>
            <i>
              <IoMoonOutline />
            </i>
            Sleep
            <IoArrowForward />
          </span>
          <span>
            <i>
              <IoLeafOutline />
            </i>
            Wellness
            <IoArrowForward />
          </span>
          <span>
            <i>
              <IoCreateOutline />
            </i>
            Reflection
            <IoArrowForward />
          </span>
        </div>
        <div className="rx-streak-mini">
          <div className="rx-streak-top">
            <IoFlame aria-hidden="true" />
            <div>
              <small>Streak Progress</small>
              <b>12 Days</b>
            </div>
          </div>
          <div className="rx-week" aria-hidden="true">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <span key={day} className={day === "Mon" ? "is-done" : day === "Tue" ? "is-today" : undefined}>
                {day}
                <i />
              </span>
            ))}
          </div>
        </div>
      </AppPhone>
    </div>
  );
}
