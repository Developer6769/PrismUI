import { useState } from "react";

interface SourceStats {
  files: number;
  lines: number;
}

/** Loads the source line/file counts on demand (the counting code is only fetched when first needed). */
export function useSourceStats() {
  const [stats, setStats] = useState<SourceStats | null>(null);

  async function load() {
    if (stats) return;
    const { getSourceStats } = await import("../utils/siteStats");
    setStats(await getSourceStats());
  }

  return { stats, load };
}
