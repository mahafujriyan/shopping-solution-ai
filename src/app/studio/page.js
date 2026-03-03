import OutfitStudio from "@/components/OutfitStudio";

export const metadata = {
  title: "Studio | Shopping Solution AI",
};

export default function StudioPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 rounded-2xl bg-white p-6 shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
        <h1 className="text-2xl font-semibold">Outfit Studio</h1>
        <p className="mt-2 text-sm text-gray-600">
          Upload your image and dress, then adjust placement and color to preview your style before purchase.
        </p>
      </div>
      <OutfitStudio />
    </main>
  );
}