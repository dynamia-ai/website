import {NextResponse} from 'next/server';
import seed from '@/data/hami-metrics-cache.json';
import {fetchHamiGithubStars} from '@/lib/site/hamiGithubStars';

export const dynamic = 'force-dynamic';

const TTL = 60_000;
let snapshot = {stars: seed.stars, fetchedAt: seed.fetchedAt, stale: true};
let nextRefreshAt = 0;
let inflight: Promise<void> | null = null;

async function refresh() {
  try {
    const stars = await fetchHamiGithubStars();
    snapshot = {stars, fetchedAt: new Date().toISOString(), stale: false};
  } catch {
    snapshot.stale = true;
  } finally {
    nextRefreshAt = Date.now() + TTL;
    inflight = null;
  }
}

export async function GET() {
  if (Date.now() >= nextRefreshAt) {
    inflight ??= refresh();
    await inflight;
  }
  return NextResponse.json(snapshot, {headers: {'Cache-Control': 'no-store'}});
}
