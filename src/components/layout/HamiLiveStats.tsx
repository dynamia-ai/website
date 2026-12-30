'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {useFormatter, useTranslations} from 'next-intl';
import {fetchHamiCommunityStats, fetchHamiStars, formatPulls, type HamiLiveStats} from '@/lib/site/hamiLiveStats';

const emptyStats: HamiLiveStats = {stars: null, contributors: null, pulls: null};
const HamiLiveStatsContext = createContext(emptyStats);

export function HamiLiveStatsProvider({children}: {children: ReactNode}) {
  const [stats, setStats] = useState(emptyStats);

  useEffect(() => {
    let cancelled = false;
    function update(next: Partial<HamiLiveStats>) {
      if (!cancelled) setStats((current) => ({...current, ...next}));
    }
    fetchHamiStars().then((stars) => update({stars}));
    fetchHamiCommunityStats().then(update);
    return () => {
      cancelled = true;
    };
  }, []);

  return <HamiLiveStatsContext.Provider value={stats}>{children}</HamiLiveStatsContext.Provider>;
}

interface HamiLiveStatProps {
  kind: keyof HamiLiveStats;
  className?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}

export function HamiLiveStat({kind, className, ...rest}: HamiLiveStatProps) {
  const count = useContext(HamiLiveStatsContext)[kind];
  const t = useTranslations('sitePages.home.ui');
  const format = useFormatter();
  let value: string;
  if (count == null) value = t(kind === 'stars' ? 'starPlaceholder' : 'emDash');
  else if (kind === 'stars') value = format.number(count);
  else if (kind === 'pulls') value = formatPulls(count);
  else value = String(count);
  return (
    <span className={className} {...rest}>
      {value}
    </span>
  );
}
