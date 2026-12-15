import type { Metadata } from "next";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import { PhoneShots } from "@/components/marketing/PhoneShots";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/marketing-links";

export const metadata: Metadata = {
  title: "Get the app",
  description: "Download Rest & Rx on the App Store or Google Play.",
};

export default function DownloadPage() {
  return (
    <section className="rx-section">
      <div className="rx-wrap">
        <div className="rx-sign-intro">
          <p className="rx-kicker">Get the app</p>
          <h1 className="rx-display">
            Rest &amp; Rx for <span className="rx-line">Apple and Android.</span>
          </h1>
          <p className="rx-lead">
            The same care, on either phone. Daily encouragement, perks, community, and
            wellness tools made for healthcare life.
          </p>
          <div className="rx-store-row">
            <a className="rx-store" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <FaApple aria-hidden="true" />
              <span>
                <small>Download on the</small>
                App Store
              </span>
            </a>
            <a className="rx-store" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              <FaGooglePlay aria-hidden="true" />
              <span>
                <small>Get it on</small>
                Google Play
              </span>
            </a>
          </div>
        </div>

        <PhoneShots />
      </div>
    </section>
  );
}
