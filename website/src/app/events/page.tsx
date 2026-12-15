import type { Metadata } from "next";
import { DownloadLink } from "@/components/marketing/DownloadLink";
import { Orbit } from "@/components/marketing/Orbit";

export const metadata: Metadata = {
  title: "Events & Retreats",
  description:
    "Gatherings, wellness experiences, and retreats where healthcare workers can exhale, reconnect, and feel like themselves again.",
};

const EXPERIENCES = [
  {
    index: "Gather · connect",
    title: "Community meetups",
    body: "Low-pressure ways to meet people who understand your work.",
    tone: "",
  },
  {
    index: "Rest · recharge",
    title: "Wellness experiences",
    body: "Time and space to reset, recharge, and do something just for you.",
    tone: "rx-card-sand",
  },
  {
    index: "Get away · begin",
    title: "Upcoming retreats",
    body: "Restorative trips designed around healthcare workers.",
    tone: "rx-card-mist",
    id: "retreats",
  },
];

export default function EventsPage() {
  return (
    <>
      <section className="rx-section">
        <div className="rx-wrap rx-hero-grid">
          <div>
            <p className="rx-kicker">Events and retreats</p>
            <h1 className="rx-display">
              Rest, together.
              <span className="rx-line"> In real life, too.</span>
            </h1>
            <p className="rx-lead">
              Experiences for healthcare workers to exhale, reconnect, and feel like themselves
              again.
            </p>
            <div className="rx-actions">
              <DownloadLink className="rx-btn" arrow>
                Get details in the app
              </DownloadLink>
            </div>
          </div>
          <Orbit
            core={
              <>
                Rest
                <br />
                Connect
                <br />
                Recharge
              </>
            }
            caption="A little space to be together."
          />
        </div>
      </section>

      <section className="rx-section rx-band-mist">
        <div className="rx-wrap rx-split">
          <div>
            <p className="rx-kicker">Made for healthcare hearts</p>
            <h2 className="rx-display">
              Good people.
              <br />
              <span className="rx-line">Room to reset.</span>
            </h2>
          </div>
          <div>
            <p className="rx-lead" style={{ marginTop: 0 }}>
              From restorative gatherings to retreats that make space to reconnect, we&apos;re
              creating experiences for healthcare workers to exhale and feel cared for.
            </p>
            <DownloadLink className="rx-card-link" arrow>
              Upcoming details are shared inside the app
            </DownloadLink>
          </div>
        </div>
      </section>

      <section className="rx-section">
        <div className="rx-wrap">
          <p className="rx-kicker">Upcoming experiences</p>
          <h2 className="rx-display">
            Find your next moment <span className="rx-line">to pause.</span>
          </h2>
          <div className="rx-grid-3" style={{ marginTop: "2rem" }}>
            {EXPERIENCES.map((item) => (
              <article key={item.title} id={item.id} className={`rx-card ${item.tone}`}>
                <div className="rx-event-mark" aria-hidden="true">
                  +
                </div>
                <span className="rx-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <DownloadLink className="rx-card-link" arrow>
                  View inside the app
                </DownloadLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-section rx-band-quiet">
        <div className="rx-wrap rx-split">
          <div>
            <p className="rx-kicker">Your well-being, our app</p>
            <h2 className="rx-display rx-display-light">
              Make a little room <span className="rx-ombre">for you.</span>
            </h2>
            <div className="rx-actions">
              <DownloadLink className="rx-btn rx-btn-light" arrow>
                Get details in the app
              </DownloadLink>
            </div>
          </div>
          <div>
            <p className="rx-lead">
              Upcoming retreats → view inside the app. Find the next gathering, experience, or
              getaway.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
