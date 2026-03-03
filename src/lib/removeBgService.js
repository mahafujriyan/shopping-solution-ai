import { env, assertEnv } from "@/config/env";

const REMOVE_BG_ENDPOINT = "https://api.remove.bg/v1.0/removebg";

export async function removeImageBackground(file) {
  assertEnv();

  const sourceBuffer = await file.arrayBuffer();
  const formData = new FormData();
  formData.append(
    "image_file",
    new Blob([sourceBuffer], { type: file.type || "image/png" }),
    file.name || "dress.png",
  );
  formData.append("size", "auto");
  formData.append("format", "png");

  const response = await fetch(REMOVE_BG_ENDPOINT, {
    method: "POST",
    headers: {
      "X-Api-Key": env.removeBgKey,
    },
    body: formData,
  });

  if (!response.ok) {
    let details = "remove.bg request failed.";
    try {
      const payload = await response.json();
      details =
        payload?.errors?.[0]?.title ||
        payload?.errors?.[0]?.detail ||
        details;
    } catch {
      const text = await response.text();
      if (text) details = text;
    }
    throw new Error(details);
  }

  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}
