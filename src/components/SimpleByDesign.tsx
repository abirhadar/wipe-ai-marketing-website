import Image from "next/image";

const cards = [
  {
    image: "/assets/Home-Page-V3.png",
    title: "Dump your thoughts",
    description:
      "No structure needed. Just open the app and write whatever is on your mind — stress, decisions, fears, anything.",
  },
  {
    image: "/assets/Home-Page-On-Wipe-Message-Click-Loading.png",
    title: "AI processes it",
    description:
      "Wipe reads your thoughts, detects your emotions, and breaks down what you're actually dealing with.",
  },
  {
    image: "/assets/Home-Page-On-Wipe-Message-Click-Result.png",
    title: "Reset and move on",
    description:
      "Get clarity, calm down, and see things differently. Continue your day with a clear head.",
  },
];

export default function SimpleByDesign() {
  return (
    <section className="hero-bg flex justify-center py-16 sm:py-24 lg:py-32" style={{ paddingTop: undefined, paddingBottom: undefined }}>
      <div className="w-full max-w-7xl px-6">
        {/* Header */}
        <div className="text-center" style={{ marginBottom: "40px" }}>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--foreground)] tracking-tight">
            How Wipe works
          </h2>
          <p style={{ marginTop: "20px" }} className="text-base sm:text-lg lg:text-xl text-[var(--muted)]">
            Three steps to clear your mind and reset
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-x-12 lg:gap-x-16 gap-y-16">
          {cards.map((card) => (
            <div key={card.title} className="flex flex-col items-center text-center gap-6 sm:gap-8">
              {/* Image container */}
              <div className="flex items-start justify-center">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={280}
                  height={560}
                  className="w-1/2 sm:w-3/4 h-auto"
                />
              </div>

              {/* Text */}
              <div className="flex flex-col gap-3 sm:gap-4 max-w-xs sm:max-w-none">
                <h3 className="text-2xl sm:text-3xl font-semibold text-[var(--foreground)]">{card.title}</h3>
                <p className="text-[var(--muted)] leading-relaxed text-base sm:text-lg">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
