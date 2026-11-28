export type TerrainData = {
  readonly rows: number;
  readonly cols: number;
  readonly elevations: readonly number[];
  readonly top: number;
  readonly mid: number;
  readonly base: number;
  readonly place?: string;
};

export type Grid = {
  readonly rows: number;
  readonly cols: number;
  readonly elev: Float32Array;
  readonly low: number;
  readonly high: number;
};

export type Range = readonly [number, number];

export type LandmarkKind = 'peak' | 'south' | 'plateau' | 'valley';

export type LocalizedName = { readonly en: string; readonly [lang: string]: string | undefined };

export type Landmark = {
  readonly elev: number;
  readonly kind: LandmarkKind;
  readonly name: LocalizedName;
};

export type Landform = {
  readonly i: number;
  readonly elev: number;
  readonly label: string;
  readonly kind: LandmarkKind;
};

export type WeatherTarget = {
  readonly elev: number;
  readonly temp: number;
  readonly band: Range;
};

export type WeatherPin = {
  readonly i: number;
  readonly elev: number;
  readonly temp: number;
};

export type Labels = {
  readonly hint: string;
  readonly aria: string;
  readonly axis: string;
  readonly probe: string;
};

export type Surface = {
  readonly nx: Float32Array;
  readonly nz: Float32Array;
  readonly nh: Float32Array;
  readonly fallDelay: Float32Array;
};

export type Shading = {
  readonly ngam: Float32Array;
  readonly shade: Float32Array;
};

export type Scene = Surface &
  Shading & {
    readonly lang: string;
    readonly labels: Labels;
    readonly grid: Grid;
    readonly landforms: readonly Landform[];
    readonly pins: readonly WeatherPin[];
  };

export type Buffers = {
  readonly sx: Float32Array;
  readonly sy: Float32Array;
  readonly depth: Float32Array;
  readonly land: Float32Array;
};

export type Viewport = {
  cssW: number;
  cssH: number;
  dpr: number;
};

export type ViewState = {
  yaw: number;
  yawVel: number;
  probe: number | null;
  dragging: boolean;
  introDone: boolean;
  introFinishedAt: number;
  swayUntil: number;
  fallClock: number;
  fillAlpha: number;
  /** Положение волны света по глубине 0…1; -1 — волны нет. */
  scanPos: number;
  hudAlpha: number;
  pinReveal: number;
  dirty: boolean;
  animating: boolean;
};

export type Rect = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
};

export type RenderContext = {
  readonly ctx: CanvasRenderingContext2D;
  readonly scene: Scene;
  readonly buf: Buffers;
  readonly viewport: Viewport;
  readonly state: ViewState;
};
