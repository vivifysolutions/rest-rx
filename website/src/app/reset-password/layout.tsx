import { Suspense } from "react";
import type { Metadata } from "next";
import "../admin/admin.css";

export const metadata: Metadata = {
  title: "Reset password | Rest & Rx",
  robots: { index: false, follow: false },
};

export default function ResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="portal-login portal-login-loading">Loading…</div>}>
      {children}
    </Suspense>
  );
}
