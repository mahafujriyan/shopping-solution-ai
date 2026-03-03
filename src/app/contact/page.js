export const metadata = {
  title: "Contact | Shopping Solution AI",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <section className="rounded-2xl bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="mt-3 text-sm text-gray-600">For support, partnerships, or enterprise setup:</p>
        <ul className="mt-4 space-y-2 text-sm text-gray-700">
          <li>Email: support@shoppingsolution.ai</li>
          <li>Business: partners@shoppingsolution.ai</li>
          <li>Response time: within 24 hours</li>
        </ul>
      </section>
    </main>
  );
}