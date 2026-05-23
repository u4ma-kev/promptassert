"use client";

import Link from "next/link";
import { useState } from "react";

interface MobileMenuProps {
  githubUrl: string;
}

export default function MobileMenu({ githubUrl }: MobileMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <button
        className="md:hidden p-2"
        style={{ color: "#9ca3af" }}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div className="md:hidden border-t pb-4 pt-2" style={{ borderColor: "#1f1f1f" }}>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <Link href="/docs" style={{ color: "#9ca3af" }} onClick={() => setMenuOpen(false)}>Docs</Link>
            <Link href="/pricing" style={{ color: "#9ca3af" }} onClick={() => setMenuOpen(false)}>Pricing</Link>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#9ca3af" }}>GitHub</a>
            <Link href="/docs" className="mt-2 px-4 py-2 rounded text-center font-medium" style={{ background: "#22c55e", color: "#0a0a0a" }} onClick={() => setMenuOpen(false)}>
              Start Free →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
