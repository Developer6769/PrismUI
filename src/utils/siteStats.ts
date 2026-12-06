const sources = import.meta.glob("../**/*.{ts,tsx,css}", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;

/** Counts source lines and files under src/ — loaded lazily so it never ships with the initial bundle. */
export async function getSourceStats() {
  const files = Object.values(sources);
  const contents = await Promise.all(files.map((load) => load()));
  const lines = contents.reduce((total, text) => total + text.trimEnd().split(/\r?\n/).length, 0);
  return { files: files.length, lines };
}
