import Link from "next/link";
import MobileMenu from "./MobileMenu";

const GITHUB_URL = "https://github.com/zentritools/promptassert";

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{ background: "rgba(10,10,10,0.95)", borderColor: "#1f1f1f", backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-mono font-bold text-lg">
            <span style={{ color: "#22c55e" }}>✓</span>
            <span style={{ color: "#ededed" }}>PromptAssert</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6 text-sm font-mono">
            <Link
              href="/docs"
              className="transition-colors hover:text-white"
              style={{ color: "#9ca3af" }}
            >
              Docs
            </Link>
            <Link
              href="/pricing"
              className="transition-colors hover:text-white"
              style={{ color: "#9ca3af" }}
            >
              Pricing
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
              style={{ color: "#9ca3af" }}
            >
              GitHub
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/docs"
              className="text-sm font-mono px-4 py-1.5 rounded border font-medium transition-all hover:brightness-110"
              style={{
                background: "#22c55e",
                color: "#0a0a0a",
                borderColor: "#22c55e",
              }}
            >
              Start Free →
            </Link>
          </div>

          <MobileMenu githubUrl={GITHUB_URL} />
        </div>
      </div>
    </nav>
  );
}
