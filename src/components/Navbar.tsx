"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[var(--border)]" style={{ background: "rgba(253, 248, 244, 0.85)" }}>
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/assets/Logomark.png"
            alt="Wipe.AI logo"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="font-bold text-xl tracking-tight text-[var(--foreground)]">
            Wipe.AI
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="#features"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            How It Works
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Pricing
          </Link>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a href="#download" className="btn-primary" style={{ padding: "10px 22px", fontSize: "0.875rem" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            Download Free
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-5 h-0.5 bg-gray-600 mb-1 transition-all" style={{ transform: menuOpen ? "rotate(45deg) translate(2px, 6px)" : "none" }} />
          <div className="w-5 h-0.5 bg-gray-600 mb-1 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-gray-600 transition-all" style={{ transform: menuOpen ? "rotate(-45deg) translate(2px, -6px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[var(--border)] px-6 py-4 flex flex-col gap-4" style={{ background: "#fdf8f4" }}>
          <Link href="#features" className="text-sm font-medium text-[var(--muted)]" onClick={() => setMenuOpen(false)}>Features</Link>
          <Link href="#how-it-works" className="text-sm font-medium text-[var(--muted)]" onClick={() => setMenuOpen(false)}>How It Works</Link>
          <Link href="#pricing" className="text-sm font-medium text-[var(--muted)]" onClick={() => setMenuOpen(false)}>Pricing</Link>
          <a href="#download" className="btn-primary w-fit text-sm" style={{ padding: "10px 20px" }} onClick={() => setMenuOpen(false)}>
            Download Free
          </a>
        </div>
      )}
    </nav>
  );
}
