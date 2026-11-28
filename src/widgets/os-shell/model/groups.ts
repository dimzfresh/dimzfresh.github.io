import type { AppDef, AppId } from './types';

export type AppGroups = {
  all: readonly AppDef[];
  projects: readonly AppDef[];
  system: readonly AppDef[];
  dockSystem: readonly AppDef[];
  mobileDock: readonly AppDef[];
  mobileFolder: readonly AppDef[];
  byId: ReadonlyMap<string, AppDef>;
};

const MOBILE_DOCK_IDS: readonly AppId[] = ['messages'];

export function groupApps(apps: readonly AppDef[]): AppGroups {
  const projects = apps.filter((a) => a.group === 'project');
  const system = apps.filter((a) => a.group === 'system');
  const dockSystem = system.filter((a) => a.placement === 'dock');
  return {
    all: apps,
    projects,
    system,
    dockSystem,
    mobileDock: dockSystem.filter((a) => MOBILE_DOCK_IDS.includes(a.id)),
    mobileFolder: dockSystem.filter((a) => !MOBILE_DOCK_IDS.includes(a.id)),
    byId: new Map(apps.map((a) => [a.id, a])),
  };
}
