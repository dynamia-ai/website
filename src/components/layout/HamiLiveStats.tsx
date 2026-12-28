'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {useFormatter, useTranslations} from 'next-intl';
import seed from '@/data/hami-metrics-cache.json';
import {fetchHamiLiveStats, formatPulls, type HamiLiveStats} from '@/lib/site/hamiLiveStats';

const HamiLiveStatsContext = createContext<HamiLiveStats>({
  stars: null,
  contributors: null,
  pulls: null,
});

export function HamiLiveStatsProvider({children}: {children: ReactNode}) {
  const [stats, setStats] = useState<HamiLiveStats>({
    stars: null,
    contributors: null,
    pulls: null,
  });

  useEffect(() => {
    let cancelled = false;
    fetchHamiLiveStats().then((next) => {
      if (!cancelled) setStats(next);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return <HamiLiveStatsContext.Provider value={stats}>{children}</HamiLiveStatsContext.Provider>;
}

type StatKind = 'stars' | 'contributors' | 'pulls';

interface HamiLiveStatProps {
  kind: StatKind;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}

export function HamiLiveStat({kind, className, ...rest}: HamiLiveStatProps) {
  const stats = useContext(HamiLiveStatsContext);
  const t = useTranslations('sitePages.home.ui');
  const format = useFormatter();
  let value = t('emDash');
  if (kind === 'stars') value = format.number(stats.stars ?? seed.stars);
  if (kind === 'contributors' && stats.contributors != null) value = String(stats.contributors);
  if (kind === 'pulls' && stats.pulls != null) value = formatPulls(stats.pulls);
  return (
    <span className={className} {...rest}>
      {value}
    </span>
  );
}
