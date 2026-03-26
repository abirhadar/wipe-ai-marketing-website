import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#FBF8F4", borderTop: "1px solid #E7E5E4", marginTop: "80px" }}>
      <div style={{ maxWidth: "1100px", marginLeft: "auto", marginRight: "auto", paddingLeft: "24px", paddingRight: "24px" }}>
        {/* Main row — stacks on mobile */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-4" style={{ paddingTop: "40px", paddingBottom: "28px" }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontWeight: 800, fontSize: "15px", color: "var(--foreground)" }}>Wipe.AI</span>
            <span style={{ color: "var(--muted)", margin: "0 2px" }}>·</span>
            <span style={{ color: "var(--muted)", fontSize: "14px" }}>Clear your mind</span>
          </div>

          {/* Legal links */}
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <Link href="/privacy" style={{ fontSize: "14px", color: "var(--muted)", textDecoration: "none" }}>
              Privacy Policy
            </Link>
            <Link href="/terms" style={{ fontSize: "14px", color: "var(--muted)", textDecoration: "none" }}>
              Terms of Use
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ paddingBottom: "24px", textAlign: "center" }}>
          <p style={{ fontSize: "13px", color: "var(--muted)" }}>© 2026 Wipe.AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
