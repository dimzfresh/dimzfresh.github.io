import type { Theme } from '@/shared/config';
import type { Text } from '@/shared/i18n';

export type { Theme };
export type ProjectId = 'hypso' | 'calenduy' | 'heysasha' | 'seance';

export type ShowcaseKind = 'terrain' | 'cat' | 'carousel' | 'seance';

export type Fact = {
  label: Text;
  value: Text;
};

export type Highlight = {
  title: Text;
  text: Text;
};

export type Screen = {
  src: string;
  alt: Text;
};

export type Metric = {
  value: Text;
  label: Text;
};

export type LandingPreview = {
  src: string;
  caption: Text;
};

export type Project = {
  id: ProjectId;
  theme: Theme;
  title: Text;
  kicker: Text;
  icon: { src: string } | { text: string };
  lead: Text;
  facts: Fact[];
  results?: { title: Text; items: Metric[] };
  showcase: ShowcaseKind;
  highlights: [Highlight, Highlight, Highlight];
  stack: string[];
  screens: Screen[];
  landing?: LandingPreview;
};
