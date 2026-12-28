// Only include HAMi components, drivers and integrations in the website total.
const repositories = new Set([
  'HAMi',
  'HAMi-core',
  'volcano-vgpu-device-plugin',
  'HAMi-WebUI',
  'HAMi-DRA',
  'ascend-device-plugin',
  'k8s-dra-driver',
  'hami-vnpu-core',
  'gpu-descheduler',
  'ascend-dra-driver',
  'dcu-exporter',
  'KAI-resource-isolator',
  'amd-device-plugin',
  'dcu-dcgm',
  'amd-dra-driver',
  'amd-hami-core',
  'biren-device-plugin',
  'dra-lib',
  'enflame-dra-driver',
].map((name) => name.toLowerCase()));

export const HAMI_STAR_REPOSITORY_COUNT = repositories.size;

export async function fetchHamiGithubStars(): Promise<number> {
  const remaining = new Set(repositories);
  const signal = AbortSignal.timeout(8000);
  let stars = 0;

  for (let page = 1; ; page++) {
    const url = `https://api.github.com/orgs/Project-HAMi/repos?type=public&per_page=100&page=${page}`;
    const response = await fetch(url, {
      headers: {Accept: 'application/vnd.github+json', 'User-Agent': 'Dynamia-Website'},
      cache: 'no-store',
      signal,
    });
    if (!response.ok) throw new Error('GitHub unavailable');
    const repos = await response.json();
    if (!Array.isArray(repos)) throw new Error('Invalid GitHub repository list');

    for (const repo of repos) {
      if (typeof repo?.name !== 'string' || !remaining.delete(repo.name.toLowerCase())) continue;
      const count = repo.stargazers_count;
      if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid star count');
      stars += count;
    }

    if (remaining.size === 0) return stars;
    // Never replace a complete cached total with a partial result.
    if (!response.headers.get('link')?.includes('rel="next"')) {
      throw new Error('Incomplete HAMi repository list');
    }
  }
}
