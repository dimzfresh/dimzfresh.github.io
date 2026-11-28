import type { ReactNode } from 'react';
import { projects } from '@/entities/project';
import { groupApps, type AppDef } from '@/widgets/os-shell';
import { asset } from '@/shared/config';
import { lazyNamed, preloadLazyModules } from '../lib/lazyNamed';
import { LazyApp } from '../ui/LazyApp';

const TerrainShowcase = lazyNamed(() => import('@/features/terrain-showcase'), 'TerrainShowcase');
const CatCompanion = lazyNamed(() => import('@/features/cat-companion'), 'CatCompanion');
const CarouselGenerator = lazyNamed(() => import('@/features/carousel-generator'), 'CarouselGenerator');
const SeancePrototype = lazyNamed(() => import('@/features/seance-prototype'), 'SeancePrototype');
const CaseSection = lazyNamed(() => import('@/widgets/case-section'), 'CaseSection');
const Colophon = lazyNamed(() => import('@/widgets/colophon'), 'Colophon');
const AboutApp = lazyNamed(() => import('@/widgets/os-apps'), 'AboutApp');
const BrowserApp = lazyNamed(() => import('@/widgets/os-apps'), 'BrowserApp');
const MessagesApp = lazyNamed(() => import('@/widgets/os-apps'), 'MessagesApp');
const Services = lazyNamed(() => import('@/widgets/services'), 'Services');
const StackTerminal = lazyNamed(() => import('@/widgets/stack'), 'StackTerminal');
const Team = lazyNamed(() => import('@/widgets/team'), 'Team');

const showcases = {
  terrain: () => <TerrainShowcase />,
  cat: () => <CatCompanion />,
  carousel: () => <CarouselGenerator />,
  seance: () => <SeancePrototype />,
} satisfies Record<string, () => ReactNode>;

const projectApps: AppDef[] = projects.map((p) => ({
  id: p.id,
  title: p.title,
  label: p.kicker,
  theme: p.theme,
  group: 'project',
  placement: 'dock',
  size: { w: 1180, h: 860 },
  icon: 'src' in p.icon ? { kind: 'image', src: p.icon.src } : { kind: 'text', text: p.icon.text, bg: '#0A0A0A' },
  render: () => (
    <LazyApp>
      <CaseSection project={p} showcase={<LazyApp>{showcases[p.showcase]()}</LazyApp>} />
    </LazyApp>
  ),
}));

const system: AppDef[] = [
  {
    id: 'about',
    title: { ru: 'Обо мне', en: 'About me' },
    label: { ru: 'Визитка', en: 'Profile' },
    theme: 'ink',
    group: 'system',
    placement: 'dock',
    size: { w: 1100, h: 820 },
    icon: { kind: 'image', src: asset('avatar.webp') },
    render: (ctx) => (
      <LazyApp>
        <AboutApp onOpen={ctx.open} />
      </LazyApp>
    ),
  },
  {
    id: 'services',
    title: { ru: 'Услуги', en: 'Services' },
    label: { ru: 'Чем помогу', en: 'What I do' },
    theme: 'ink',
    group: 'system',
    placement: 'dock',
    size: { w: 1100, h: 820 },
    icon: { kind: 'icon', name: 'services', tint: 'orange' },
    render: () => (
      <LazyApp>
        <Services />
      </LazyApp>
    ),
  },
  {
    id: 'team',
    title: { ru: 'Как я работаю', en: 'How I work' },
    label: { ru: 'Подход и процесс', en: 'Approach & process' },
    theme: 'ink',
    group: 'system',
    placement: 'dock',
    size: { w: 1000, h: 780 },
    icon: { kind: 'icon', name: 'notes', tint: 'amber' },
    render: () => (
      <LazyApp>
        <Team />
      </LazyApp>
    ),
  },
  {
    id: 'stack',
    title: { ru: 'Стек', en: 'Stack' },
    label: { ru: 'iOS, веб, AI, бэкенд', en: 'iOS, web, AI, backend' },
    theme: 'ink',
    group: 'system',
    placement: 'dock',
    size: { w: 780, h: 600 },
    icon: { kind: 'icon', name: 'terminal', tint: 'graphite' },
    render: () => (
      <LazyApp>
        <StackTerminal />
      </LazyApp>
    ),
  },
  {
    id: 'messages',
    title: { ru: 'Сообщения', en: 'Messages' },
    label: { ru: 'Связаться', en: 'Contact' },
    theme: 'ink',
    group: 'system',
    placement: 'dock',
    size: { w: 480, h: 640 },
    icon: { kind: 'icon', name: 'messages', tint: 'green' },
    render: () => (
      <LazyApp>
        <MessagesApp />
      </LazyApp>
    ),
  },
  {
    id: 'browser',
    title: { ru: 'Браузер', en: 'Browser' },
    label: { ru: 'SÉANCE в вебе', en: 'SÉANCE on the web' },
    theme: 'seance',
    group: 'system',
    placement: 'menu',
    size: { w: 1240, h: 820 },
    icon: { kind: 'icon', name: 'browser', tint: 'blue' },
    render: () => (
      <LazyApp>
        <BrowserApp />
      </LazyApp>
    ),
  },
  {
    id: 'readme',
    title: { ru: 'Как сделан сайт', en: 'How this site is built' },
    label: { ru: 'README', en: 'README' },
    theme: 'ink',
    group: 'system',
    placement: 'menu',
    size: { w: 980, h: 680 },
    icon: { kind: 'icon', name: 'readme', tint: 'violet' },
    render: () => (
      <LazyApp>
        <Colophon />
      </LazyApp>
    ),
  },
];

export const apps: AppDef[] = [...projectApps, ...system];
export const appGroups = groupApps(apps);

export const preloadApps = preloadLazyModules;
