import { useSiteSettings } from '../../hooks/useSiteSettings';
import { Layout } from '../../layout/Layout';
import { LatestRuns } from './LatestRuns';
import { LoadGauge } from './LoadGauge';
import { PersonalBests } from './PersonalBests';
import { PhaseCalendar } from './PhaseCalendar';
import { RacePlan } from './RacePlan';
import { Recovery } from './Recovery';
import { StaleBanner } from './StaleBanner';
import type { AthleteData, Best, RecoveryDay } from './types';
import { WeeklySummary } from './WeeklySummary';

interface Props {
  data?: AthleteData;
  best?: (Best | null)[];
  /** Present only on my own computer. */
  recovery?: RecoveryDay[];
}

export function TrainingPage({ data, best, recovery = [] }: Props) {
  // English only, so the visitor's language choice for the other pages is left as it is.
  const site = useSiteSettings({ multilingual: false });

  return (
    <Layout site={site} page="training" mainClassName="training">
      {data && <StaleBanner generated={data.generated} />}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6">
        <h1 className="sr-only">My training</h1>
        {data ? (
          <>
            <div className="space-y-6 min-w-0">
              {best && <PersonalBests best={best} />}
              <RacePlan data={data} />
              <PhaseCalendar plan={data.racePlan} />
              <WeeklySummary summary={data.ranges['Last 7 Days'].All} effortLabel={data.effortLabel} />
              {data.latestRuns.length > 0 && <LatestRuns runs={data.latestRuns} />}
              <LoadGauge load={data.load} source={data.source} />
              {recovery.length > 0 && <Recovery days={recovery} />}
            </div>
            <p className="text-xs text-zinc-500 text-center mt-6">Activities from Garmin, personal bests from <a className="underline" href="https://www.strava.com" target="_blank" rel="noopener">Strava</a>. Updates daily · data as of {data.generated}. Routes, locations and activity names are never published.</p>
          </>
        ) : <p className="text-center text-zinc-500">The training data could not be loaded. Please reload the page.</p>}
      </div>
    </Layout>
  );
}
