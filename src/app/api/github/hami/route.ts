import {NextResponse} from 'next/server';
import {fetchHamiGithubStars} from '@/lib/site/hamiGithubStars';

export const dynamic = 'force-dynamic';

interface StarSnapshot {
  stars: number;
  fetchedAt: string;
}

const TTL = 60_000;
let snapshot: StarSnapshot | null = null;
let nextRefreshAt = 0;
let inflight: Promise<void> | null = null;

async function refresh() {
  try {
    const stars = await fetchHamiGithubStars();
    snapshot = {stars, fetchedAt: new Date().toISOString()};
  } catch {
    snapshot = null;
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
  return NextResponse.json(
    {stars: snapshot?.stars ?? null, fetchedAt: snapshot?.fetchedAt ?? null, stale: snapshot === null},
    {headers: {'Cache-Control': 'no-store'}},
  );
}
