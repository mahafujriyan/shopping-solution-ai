export const metadata = {
  title: "Privacy | Shopping Solution AI",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <article className="rounded-2xl bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-semibold">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-7 text-gray-600">
          Uploaded images are processed only to generate previews. We do not sell user content. API keys are handled via
          secure environment variables and production traffic should run over HTTPS.
        </p>
      </article>
    </main>
  );
}