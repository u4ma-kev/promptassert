import Link from "next/link";

export const dynamic = "force-static";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
      <div className="font-mono text-6xl font-bold mb-4" style={{ color: "#22c55e" }}>404</div>
      <h1 className="text-2xl font-bold font-mono mb-4" style={{ color: "#ededed" }}>Page not found</h1>
      <p className="text-sm mb-8" style={{ color: "#9ca3af" }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded font-mono font-semibold text-sm"
        style={{ background: "#22c55e", color: "#0a0a0a" }}
      >
        Go home →
      </Link>
    </div>
  );
}
