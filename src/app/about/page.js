export const metadata = {
  title: "About | Shopping Solution AI",
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <article className="rounded-2xl bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-semibold">About Us</h1>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          Shopping Solution AI is built to reduce uncertainty in online fashion shopping. Our platform gives customers
          a realistic preview workflow that blends speed, simplicity, and scalable infrastructure.
        </p>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          The architecture is optimized for public launch with secure API integration, validation, and a mobile-first
          user interface suitable for modern commerce experiences.
        </p>
      </article>
    </main>
  );
}