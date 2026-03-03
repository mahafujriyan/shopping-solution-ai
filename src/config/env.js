export const env = {
  removeBgKey: process.env.REMOVE_BG_KEY || "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "",
};

export function assertEnv() {
  if (!env.removeBgKey) {
    throw new Error("Missing REMOVE_BG_KEY environment variable.");
  }
}