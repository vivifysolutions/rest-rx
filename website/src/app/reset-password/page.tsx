"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { requestPasswordReset } from "@/lib/api";

/** Matches the app's signup rule. */
const MIN_PASSWORD_LENGTH = 6;
const APP_SIGN_IN_URL = "restandrx://login";

type LinkState =
  | { status: "checking" }
  | { status: "ready"; email: string }
  | { status: "invalid" }
  | { status: "done" };

function resetErrorMessage(error: unknown): string {
  const code =
    error && typeof error === "object" && "code" in error
      ? String((error as { code: string }).code)
      : "";
  switch (code) {
    case "auth/weak-password":
      return `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    case "auth/expired-action-code":
    case "auth/invalid-action-code":
      return "This link has expired or was already used. Request a new one below.";
    case "auth/user-disabled":
      return "This account has been disabled. Contact support@restandrx.com.";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error. Check your connection and try again.";
    default:
      return "Something went wrong. Please try again.";
  }
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="portal-login">
      <div className="portal-login-backdrop" aria-hidden />
      <section className="portal-login-brand" aria-label="Rest & Rx">
        <Link href="/" className="portal-login-logo-link">
          <Image
            src="/logo.png"
            alt="Rest & Rx"
            width={180}
            height={90}
            className="portal-login-logo"
            priority
          />
        </Link>
        <h1 className="portal-login-headline font-subheading">Reset your password</h1>
        <p className="portal-login-lead">
          Choose a new password for your Rest & Rx account. It works in the app and the
          partner portal.
        </p>
      </section>
      <section className="portal-login-panel">
        <div className="portal-login-card">{children}</div>
        <p className="portal-login-legal">
          Need help? Email <a href="mailto:support@restandrx.com">support@restandrx.com</a>.
        </p>
      </section>
    </div>
  );
}

/** Step 1: no link yet. Ask for the email and send a reset link. */
function RequestLinkForm({ intro }: { intro?: string }) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <>
        <div className="portal-login-card-header">
          <h2 className="font-subheading">Check your email</h2>
          <p>
            If an account exists for {email.trim()}, we&apos;ve sent a link to reset your
            password. Check your inbox and spam folder.
          </p>
        </div>
        <p className="portal-login-footer">
          <button type="button" className="portal-login-alert-btn" onClick={() => setSent(false)}>
            Use a different email
          </button>
          <br />
          <Link href="/portal/login">← Back to sign in</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <div className="portal-login-card-header">
        <h2 className="font-subheading">Forgot your password?</h2>
        <p>{intro ?? "Enter your email and we'll send you a link to reset it."}</p>
      </div>
      <form className="portal-login-form" onSubmit={handleSubmit}>
        <label className="portal-login-field">
          <span>Email address</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
            placeholder="you@example.com"
            disabled={submitting}
          />
        </label>
        {error && (
          <p className="portal-login-form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="portal-login-submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send reset link"}
        </button>
      </form>
      <p className="portal-login-footer">
        <Link href="/portal/login">← Back to sign in</Link>
      </p>
    </>
  );
}

/** Step 2: opened from the email. Set the new password with the link's code. */
function NewPasswordForm({ oobCode }: { oobCode: string }) {
  const [state, setState] = useState<LinkState>({ status: "checking" });
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    verifyPasswordResetCode(auth, oobCode)
      .then((email) => active && setState({ status: "ready", email }))
      .catch(() => active && setState({ status: "invalid" }));
    return () => {
      active = false;
    };
  }, [oobCode]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      await confirmPasswordReset(auth, oobCode, password);
      setState({ status: "done" });
    } catch (err) {
      const code =
        err && typeof err === "object" && "code" in err ? String((err as { code: string }).code) : "";
      if (code === "auth/expired-action-code" || code === "auth/invalid-action-code") {
        setState({ status: "invalid" });
      } else {
        setError(resetErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (state.status === "checking") {
    return (
      <div className="portal-login-card-header">
        <h2 className="font-subheading">Checking your link…</h2>
      </div>
    );
  }

  if (state.status === "invalid") {
    return (
      <RequestLinkForm intro="This link has expired or was already used. Enter your email and we'll send you a new one." />
    );
  }

  if (state.status === "done") {
    return (
      <>
        <div className="portal-login-card-header">
          <h2 className="font-subheading">Password updated</h2>
          <p>You can now sign in to Rest & Rx with your new password.</p>
        </div>
        <a href={APP_SIGN_IN_URL} className="portal-login-submit"
          style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
          Open the Rest & Rx app
        </a>
        <p className="portal-login-footer">
          Brand partner or team member? <Link href="/portal/login">Sign in to the portal</Link>
        </p>
      </>
    );
  }

  return (
    <>
      <div className="portal-login-card-header">
        <h2 className="font-subheading">Choose a new password</h2>
        <p>For {state.email}</p>
      </div>
      <form className="portal-login-form" onSubmit={handleSubmit}>
        <label className="portal-login-field">
          <span>New password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={MIN_PASSWORD_LENGTH}
            autoComplete="new-password"
            placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
            disabled={submitting}
          />
        </label>
        <label className="portal-login-field">
          <span>Confirm new password</span>
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            autoComplete="new-password"
            placeholder="Enter it again"
            disabled={submitting}
          />
        </label>
        {error && (
          <p className="portal-login-form-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="portal-login-submit" disabled={submitting}>
          {submitting ? "Saving…" : "Save new password"}
        </button>
      </form>
    </>
  );
}

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const oobCode = searchParams.get("oobCode");
  return <Shell>{oobCode ? <NewPasswordForm oobCode={oobCode} /> : <RequestLinkForm />}</Shell>;
}
