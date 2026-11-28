import { useEffect } from 'react';
import { MobileHome } from '@/widgets/os-shell';
import { useMediaQuery } from '@/shared/lib/hooks';
import { appGroups, preloadApps } from '../model/apps';
import { Desktop } from './Desktop';

const MOBILE_QUERY = '(max-width: 960px)';

function usePreloadAppsWhenIdle() {
  useEffect(() => {
    if ('requestIdleCallback' in window) requestIdleCallback(preloadApps, { timeout: 2500 });
    else setTimeout(preloadApps, 1200);
  }, []);
}

export function HomePage() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  usePreloadAppsWhenIdle();
  return isMobile ? <MobileHome groups={appGroups} /> : <Desktop />;
}
