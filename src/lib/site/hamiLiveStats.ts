export interface HamiLiveStats {
  stars: number | null;
  contributors: number | null;
  pulls: number | null;
}

export function formatPulls(pulls: number): string {
  return `${new Intl.NumberFormat('en-US').format(Math.floor(pulls / 1000))}K`;
}

async function fetchStats(path: string): Promise<Record<string, unknown> | null> {
  try {
    const response = await fetch(path);
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export async function fetchHamiStars(): Promise<number | null> {
  const github = await fetchStats('/api/github/hami');
  const stars = github?.stars;
  if (github?.stale || typeof stars !== 'number' || !Number.isSafeInteger(stars) || stars < 0) return null;
  return stars;
}

export async function fetchHamiCommunityStats(): Promise<Omit<HamiLiveStats, 'stars'>> {
  const community = await fetchStats('/api/community/hami');
  return {
    contributors: community?.contributors != null ? Number(community.contributors) : null,
    pulls: community?.pulls != null ? Number(community.pulls) : null,
  };
}
