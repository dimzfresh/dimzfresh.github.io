import { site } from '@/shared/config';
import { Clock, LangSwitch } from '@/shared/ui';
import type { AppGroups } from '../model/groups';
import { useAppSheet } from '../model/useAppSheet';
import { AppSheet } from './AppSheet';
import { HomeScreen } from './HomeScreen';
import './MobileHome.css';

export function MobileHome({ groups }: { groups: AppGroups }) {
  const { app, sheetRef, launch, close, ctx } = useAppSheet(groups);
  return (
    <main className="m-home">
      <div className="m-status">
        <b>
          <Clock />
        </b>
        <span className="m-status-right">
          <span>{site.os}</span>
          <LangSwitch />
        </span>
      </div>
      <HomeScreen groups={groups} inert={!!app} onLaunch={launch} />
      <AppSheet app={app} sheetRef={sheetRef} ctx={ctx} onClose={close} />
    </main>
  );
}
