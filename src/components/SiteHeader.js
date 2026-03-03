import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/studio", label: "Studio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-indigo-100/90 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#9333EA] text-sm font-bold text-white">
            SS
          </span>
          <span className="font-[var(--font-poppins)] text-sm font-semibold text-[#111111] sm:text-base">
            Shopping Solution AI
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-indigo-50 hover:text-indigo-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/studio"
          className="rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#9333EA] px-4 py-2 text-xs font-semibold text-white sm:text-sm"
        >
          Start Preview
        </Link>
      </div>
    </header>
  );
}