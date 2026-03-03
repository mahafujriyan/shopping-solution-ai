import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-indigo-100 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 text-sm text-gray-600 sm:grid-cols-2 sm:px-6 md:grid-cols-4">
        <div>
          <h3 className="font-[var(--font-poppins)] font-semibold text-[#111111]">Shopping Solution AI</h3>
          <p className="mt-2 text-xs leading-6">
            AI-powered outfit previews before purchase. Built for mobile-first fashion discovery.
          </p>
        </div>

        <div>
          <h3 className="font-[var(--font-poppins)] font-semibold text-[#111111]">Product</h3>
          <ul className="mt-2 space-y-2 text-xs">
            <li><Link href="/studio">Studio</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-[var(--font-poppins)] font-semibold text-[#111111]">Support</h3>
          <ul className="mt-2 space-y-2 text-xs">
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-[var(--font-poppins)] font-semibold text-[#111111]">Deployment</h3>
          <p className="mt-2 text-xs leading-6">Optimized for Next.js on Vercel with secure remove.bg API integration.</p>
        </div>
      </div>
    </footer>
  );
}