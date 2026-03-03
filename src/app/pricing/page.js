const plans = [
  {
    name: "Free",
    price: "$0",
    note: "Great for trying the product",
    items: ["Standard preview", "Basic image controls", "Watermarked export"],
  },
  {
    name: "Premium",
    price: "$9/mo",
    note: "For active shoppers",
    items: ["HD export", "No watermark", "Priority processing", "Saved history"],
  },
  {
    name: "Business",
    price: "Custom",
    note: "For brands and boutiques",
    items: ["API access", "Branded studio", "Analytics dashboard", "Partner support"],
  },
];

export const metadata = {
  title: "Pricing | Shopping Solution AI",
};

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 className="text-3xl font-semibold">Pricing</h1>
      <p className="mt-2 max-w-2xl text-sm text-gray-600">Simple plans that scale from personal use to retail partner deployment.</p>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.name} className="rounded-2xl bg-white p-5 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            <h2 className="text-lg font-semibold">{plan.name}</h2>
            <p className="mt-1 text-2xl font-semibold text-indigo-700">{plan.price}</p>
            <p className="mt-1 text-sm text-gray-500">{plan.note}</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              {plan.items.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}