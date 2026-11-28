import type { ReactNode } from 'react';
import type { ProjectId, Theme } from '@/entities/project';
import type { Text } from '@/shared/i18n';
import type { AppIconSpec } from '@/shared/ui';

export type SystemAppId = 'about' | 'services' | 'team' | 'stack' | 'messages' | 'browser' | 'readme';
export type AppId = ProjectId | SystemAppId;

export type OpenApp = (id: AppId, origin?: DOMRect | null) => void;

export interface AppContext {
  open: (id: AppId) => void;
}

export interface AppDef {
  id: AppId;
  title: Text;
  label: Text;
  theme: Theme;
  icon: AppIconSpec;
  size: { w: number; h: number };
  group: 'project' | 'system';
  placement: 'dock' | 'menu';
  render: (ctx: AppContext) => ReactNode;
}
