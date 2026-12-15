"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, signOut as firebaseSignOut, type User } from "firebase/auth";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok } from "react-icons/fa";
import { auth } from "@/lib/firebase";
import { SUPPORT_EMAIL } from "@/lib/legal-copy";
import { APP_STORE_URL, NAV, PLAY_STORE_URL, SOCIAL_LINKS } from "@/lib/marketing-links";
import { DownloadLink } from "./DownloadLink";

const BARE_PREFIXES = ["/admin", "/portal", "/brand"];

const SOCIAL_ICONS = {
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
  LinkedIn: FaLinkedinIn,
} as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MarketingFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return unsubscribe;
  }, []);

  if (BARE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return <>{children}</>;
  }

  async function handleSignOut() {
    await firebaseSignOut(auth);
    router.push("/portal/login");
  }

  return (
    <div className="rx-site">
      <div className="rx-top">
        <header className="rx-header">
          <Link href="/" className="rx-brand">
            <Image src="/logo.png" alt="" width={48} height={48} priority />
            <span className="font-heading">Rest &amp; Rx</span>
          </Link>
          <nav className={open ? "rx-nav is-open" : "rx-nav"} aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <DownloadLink className="rx-btn rx-nav-cta">Get the app</DownloadLink>
          </nav>
          <div className="rx-header-end">
            {user ? (
              <button type="button" className="rx-signin" onClick={() => void handleSignOut()}>
                Sign out
              </button>
            ) : (
              <Link href="/portal/login" className="rx-signin">
                Sign in
              </Link>
            )}
            <DownloadLink className="rx-btn rx-header-cta">Get the app</DownloadLink>
            <button
              type="button"
              className="rx-menu"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </header>
      </div>
      <div className="rx-main">{children}</div>
      <footer className="rx-footer">
        <div className="rx-wrap rx-footer-grid">
          <div>
            <p className="rx-footer-brand font-heading">Rest &amp; Rx</p>
            <p className="rx-footer-tag">Because even healers deserve R &amp; R</p>
            <div className="rx-socials">
              {SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICONS[item.name];
                return (
                  <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={item.name}>
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>
          <div>
            <p className="rx-footer-label">Explore</p>
            <ul>
              {NAV.filter((item) => item.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/partner">Become a partner</Link>
              </li>
            </ul>
          </div>
          <div id="get-the-app">
            <p className="rx-footer-label">Your well-being, use the app</p>
            <ul>
              <li>
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                  App Store
                </a>
              </li>
              <li>
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                  Google Play
                </a>
              </li>
              <li>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="rx-wrap rx-footer-bottom">
          <p>© {new Date().getFullYear()} Rest &amp; Rx</p>
          <p className="rx-footer-legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/community-guidelines">Community guidelines</Link>
            <Link href="/delete-account">Delete account</Link>
          </p>
          <p>Made with care for healthcare heroes</p>
        </div>
      </footer>
    </div>
  );
}
