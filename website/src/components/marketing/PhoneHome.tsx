import {
  IoBookmarkOutline,
  IoFlame,
  IoFlowerOutline,
  IoHappyOutline,
  IoHeartOutline,
  IoHome,
  IoNotificationsOutline,
  IoPeopleOutline,
  IoPersonOutline,
  IoPricetagOutline,
  IoSearchOutline,
  IoShareOutline,
  IoTicketOutline,
} from "react-icons/io5";

const SHORTCUTS = [
  { label: "Discounts", icon: IoPricetagOutline, from: "#cfe0c3", to: "#95b8d1" },
  { label: "Events", icon: IoTicketOutline, from: "#a0ccee", to: "#fea9a2" },
  { label: "Groups", icon: IoPeopleOutline, from: "#bcf0fc", to: "#f2d4e9" },
  { label: "Check In", icon: IoHappyOutline, from: "#f8e3ca", to: "#f6ad88" },
] as const;

const EVENTS = [
  { title: "Community meetup", date: "Apr-12-2026", image: "/events/meetup.jpg" },
  { title: "Wellness reset", date: "May-3-2026", image: "/events/reset.jpg" },
] as const;

const TABS = [
  { label: "Home", icon: IoHome, active: true },
  { label: "Discover", icon: IoSearchOutline, active: false },
  { label: "Community", icon: IoPeopleOutline, active: false },
  { label: "Wellness", icon: IoFlowerOutline, active: false },
  { label: "Profile", icon: IoPersonOutline, active: false },
] as const;

export function PhoneHome() {
  return (
    <div className="rx-phone">
      <div className="rx-phone-bezel">
        <div className="rx-phone-screen">
          <span className="rx-phone-island" aria-hidden="true" />
          <div className="rx-phone-home">
            <div className="rx-phone-top">
              <span className="rx-phone-avatar" aria-hidden="true">
                A
              </span>
              <span className="rx-phone-tools">
                <span className="rx-phone-streak">
                  <IoFlame aria-hidden="true" />
                  12
                </span>
                <span className="rx-phone-bell" aria-hidden="true">
                  <IoNotificationsOutline />
                </span>
              </span>
            </div>
            <p className="rx-phone-hello">
              <span>Good morning,</span>
              <span className="rx-phone-name">Alex</span>
            </p>
            <p className="rx-phone-sub">
              Before the day asks anything of you, take a moment for yourself.
            </p>
            <article className="rx-phone-card">
              <p className="rx-phone-eyebrow">Daily Affirmations</p>
              <p className="rx-phone-quote">
                You&apos;ve poured into everyone else. Now it&apos;s your turn.
              </p>
              <div className="rx-phone-card-foot">
                <span className="rx-phone-actions" aria-hidden="true">
                  <IoHeartOutline />
                  <IoBookmarkOutline />
                  <IoShareOutline />
                </span>
                <span className="rx-phone-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </article>
            <div className="rx-phone-shortcuts">
              {SHORTCUTS.map((item) => (
                <div key={item.label} className="rx-phone-shortcut">
                  <span
                    style={{ background: `linear-gradient(160deg, ${item.from}, ${item.to})` }}
                    aria-hidden="true"
                  >
                    <item.icon />
                  </span>
                  {item.label}
                </div>
              ))}
            </div>
            <div className="rx-phone-events">
              <div className="rx-phone-events-head">
                <strong>My Upcoming Events</strong>
                <span>View all</span>
              </div>
              <div className="rx-phone-event-row">
                {EVENTS.map((event) => (
                  <div key={event.title} className="rx-phone-event">
                    <img src={event.image} alt="" />
                    <span>
                      <b>{event.title}</b>
                      <small>{event.date}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="rx-phone-tabs" aria-hidden="true">
            {TABS.map((tab) => (
              <span key={tab.label} className={tab.active ? "is-active" : undefined}>
                <tab.icon />
                {tab.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
