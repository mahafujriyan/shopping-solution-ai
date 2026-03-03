import Link from "next/link";
import OutfitStudio from "@/components/OutfitStudio";

const featureCards = [
  {
    title: "AI Background Removal",
    text: "Automatically removes dress background using remove.bg for transparent overlays.",
  },
  {
    title: "Live Outfit Controls",
    text: "Drag, resize, and recolor dress layers with real-time HSL tuning.",
  },
  {
    title: "Instant Export",
    text: "Download your final preview as a high-quality PNG in one tap.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 pb-8 pt-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_400px] md:pt-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600">Public Launch Edition</p>
          <h1 className="mt-3 max-w-xl text-3xl font-semibold leading-tight text-[#111111] sm:text-5xl">
            Try outfits virtually before you buy.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Shopping Solution AI lets shoppers upload their photo and dress image, generate a transparent outfit layer,
            fine-tune color, and preview the final look in seconds.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/studio" className="rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] px-5 py-3 text-sm font-semibold text-white">
              Launch Studio
            </Link>
            <Link href="/pricing" className="rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-700">
              View Pricing
            </Link>
          </div>
        </div>

        <aside className="rounded-2xl bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
          <h2 className="text-lg font-semibold">How It Works</h2>
          <ol className="mt-3 space-y-3 text-sm text-gray-600">
            <li>1. Upload your photo</li>
            <li>2. Upload dress image</li>
            <li>3. Remove dress background</li>
            <li>4. Reposition and recolor</li>
            <li>5. Download final preview</li>
          </ol>
          <p className="mt-4 rounded-xl bg-indigo-50 p-3 text-xs text-indigo-700">
            API-protected backend with input validation, rate limiting, and secure environment variables.
          </p>
        </aside>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-2 sm:px-6 md:grid-cols-3">
        {featureCards.map((feature) => (
          <article key={feature.title} className="rounded-2xl bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            <h3 className="text-base font-semibold">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Live Studio</h2>
          <Link href="/studio" className="text-sm font-semibold text-indigo-700">
            Open full studio page
          </Link>
        </div>
        <OutfitStudio />
      </section>
    </main>
  );
}