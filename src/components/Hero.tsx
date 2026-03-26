import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center">
      <div className="px-6 sm:px-12 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 sm:gap-16 lg:gap-24">

          {/* Left — text content */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-6 max-w-md">
            {/* App badge */}
            <div className="flex items-center gap-3">
              <Image
                src="/assets/Logomark.png"
                alt="Wipe.AI"
                width={48}
                height={48}
                className="rounded-2xl"
              />
              <span className="font-bold text-xl text-[var(--foreground)]">Wipe.AI</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight text-[var(--foreground)]">
              Your mind
              <br />
              gets full.
              <br />
              Wipe clears it.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Dump your thoughts, process emotions, and regain clarity. Wipe helps you think clearly and move forward.
            </p>

            {/* CTA */}
            <a href="#download" className="btn-primary mt-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              Download Free
            </a>
          </div>

          {/* Right — phone mockup */}
          <div className="flex items-center justify-center">
            <div className="phone-glow">
              <Image
                src="/assets/Home-Page-On-Wipe-Message-Click-Result.png"
                alt="Wipe.AI app screenshot"
                width={420}
                height={840}
                className="relative z-10 w-[200px] sm:w-[252px] lg:w-[294px] h-auto"
                priority
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
