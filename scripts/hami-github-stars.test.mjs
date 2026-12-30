import assert from 'node:assert/strict';
import test from 'node:test';
import {fetchHamiGithubStars, HAMI_STAR_REPOSITORY_COUNT} from '../src/lib/site/hamiGithubStars.ts';
import {fetchHamiStars} from '../src/lib/site/hamiLiveStats.ts';

// Fixed repository counts keep the expected sum independent of live GitHub data.
const repos = Object.entries({
  HAMi: 5642,
  'HAMi-core': 365,
  'volcano-vgpu-device-plugin': 180,
  'HAMi-WebUI': 102,
  'HAMi-DRA': 43,
  'ascend-device-plugin': 40,
  'k8s-dra-driver': 31,
  'hami-vnpu-core': 12,
  'gpu-descheduler': 11,
  'ascend-dra-driver': 7,
  'dcu-exporter': 7,
  'KAI-resource-isolator': 7,
  'amd-device-plugin': 5,
  'dcu-dcgm': 5,
  'amd-dra-driver': 2,
  'amd-hami-core': 2,
  'biren-device-plugin': 1,
  'dra-lib': 0,
  'enflame-dra-driver': 0,
}).map(([name, stargazers_count]) => ({name, stargazers_count}));

test('sums only the selected HAMi repositories in one organization request', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json([
    ...repos,
    {name: 'mock-device-plugin', stargazers_count: 14},
    {name: 'website', stargazers_count: 13},
    {name: 'future-repo', stargazers_count: 1000},
  ]));
  assert.equal(HAMI_STAR_REPOSITORY_COUNT, 19);
  assert.equal(await fetchHamiGithubStars(), 6462);
  assert.equal(request.mock.callCount(), 1);
  assert.equal(new URL(request.mock.calls[0].arguments[0]).pathname, '/orgs/Project-HAMi/repos');
});

test('matches repository names case-insensitively and counts differently cased repeats once', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => Response.json([
    {...repos[0], name: 'hami'},
    {...repos[0], name: 'HAMI'},
    ...repos.slice(1),
  ]));
  assert.equal(await fetchHamiGithubStars(), 6462);
});

test('counts each repository once across pages and includes new stars on zero-star repositories', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url) => {
    if (new URL(url).searchParams.get('page') === '1') {
      return Response.json(repos.slice(0, -1), {headers: {Link: '<https://api.github.com/orgs/Project-HAMi/repos?page=2>; rel="next"'}});
    }
    return Response.json([repos[0], {...repos.at(-1), stargazers_count: 3}]);
  });
  assert.equal(await fetchHamiGithubStars(), 6465);
});

test('rejects incomplete repository lists and invalid star counts', async (t) => {
  let data = repos.slice(0, -1);
  t.mock.method(globalThis, 'fetch', async () => Response.json(data));
  await assert.rejects(fetchHamiGithubStars(), /Incomplete/);
  for (const count of [-1, 1.5, null, '5']) {
    data = [{...repos[0], stargazers_count: count}, ...repos.slice(1)];
    await assert.rejects(fetchHamiGithubStars(), /Invalid star count/);
  }
});

test('the client ignores a previous total when it becomes stale', async (t) => {
  const data = {stars: 6462, stale: false};
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json(data));
  assert.equal(await fetchHamiStars(), 6462);
  assert.equal(request.mock.calls[0].arguments[0], '/api/github/hami');
  data.stale = true;
  assert.equal(await fetchHamiStars(), null);
});

test('the client accepts zero and rejects invalid star counts', async (t) => {
  const data = {stars: 0, stale: false};
  t.mock.method(globalThis, 'fetch', async () => Response.json(data));
  assert.equal(await fetchHamiStars(), 0);
  for (const stars of [-1, 1.5, null, '5', undefined, Number.MAX_SAFE_INTEGER + 1]) {
    data.stars = stars;
    assert.equal(await fetchHamiStars(), null, String(stars));
  }
});

test('the client returns null on HTTP and network errors', async (t) => {
  const request = t.mock.method(globalThis, 'fetch', async () => Response.json({stars: 6462, stale: false}, {status: 503}));
  assert.equal(await fetchHamiStars(), null);
  request.mock.mockImplementation(async () => { throw new TypeError('Network error'); });
  assert.equal(await fetchHamiStars(), null);
});
