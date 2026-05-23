import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t mt-20" style={{ borderColor: "#1f1f1f" }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-mono font-bold text-lg mb-3">
              <span style={{ color: "#22c55e" }}>✓</span>
              <span style={{ color: "#ededed" }}> PromptAssert</span>
            </div>
            <p className="text-sm" style={{ color: "#6b7280" }}>
              Regression testing for AI prompts. Catch drift before your users do.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-3" style={{ color: "#ededed" }}>Product</h4>
            <ul className="space-y-2 text-sm" style={{ color: "#6b7280" }}>
              <li><Link href="/docs" className="hover:text-white transition-colors">Quickstart</Link></li>
              <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><a href="https://github.com/zentritools/promptassert" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a></li>
            </ul>
          </div>

          {/* Docs */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-3" style={{ color: "#ededed" }}>Documentation</h4>
            <ul className="space-y-2 text-sm" style={{ color: "#6b7280" }}>
              <li><Link href="/docs" className="hover:text-white transition-colors">Getting Started</Link></li>
              <li><Link href="/docs#ci" className="hover:text-white transition-colors">CI/CD Setup</Link></li>
              <li><Link href="/docs#assertions" className="hover:text-white transition-colors">Assertion Reference</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-mono text-sm font-semibold mb-3" style={{ color: "#ededed" }}>Support</h4>
            <ul className="space-y-2 text-sm" style={{ color: "#6b7280" }}>
              <li><a href="https://github.com/zentritools/promptassert" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Community</a></li>
              <li>{/* Contact email — DNS/MX records pending verification for promptassert.dev */}<a href="mailto:hello@promptassert.dev" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderColor: "#1f1f1f" }}>
          <p className="text-xs font-mono" style={{ color: "#4b5563" }}>
            © 2026 PromptAssert. Built for engineers who ship AI.
          </p>
          <div className="flex items-center gap-2 font-mono text-xs" style={{ color: "#4b5563" }}>
            <span style={{ color: "#22c55e" }}>●</span>
            <span>All systems passing</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
