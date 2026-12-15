import Link from "next/link";

export function DownloadLink({
  className,
  children,
  arrow = false,
}: {
  className?: string;
  children: React.ReactNode;
  arrow?: boolean;
}) {
  return (
    <Link className={className} href="/download">
      {children}
      {arrow ? <span aria-hidden="true">→</span> : null}
    </Link>
  );
}
