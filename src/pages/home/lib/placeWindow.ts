import type { WinRect } from '@/features/window-manager';
import { DOCK_HEIGHT, MENU_BAR_HEIGHT } from '@/shared/config';

type Size = { w: number; h: number };
type Viewport = { width: number; height: number };

const SIDE_MARGIN = 32;
const WIDGETS_MAX_WIDTH = 420;
const WIDGETS_SHARE = 0.34;
const WIDGETS_GAP = 24;
const MIN_AREA_WIDTH = 620;
const CASCADE_STEP = 28;
const CASCADE_LENGTH = 5;

export function placeWindow(size: Size, cascadeIndex: number, viewport: Viewport): WinRect {
  const { width, height } = viewport;
  const widgetsRight = SIDE_MARGIN + Math.min(WIDGETS_MAX_WIDTH, width * WIDGETS_SHARE) + WIDGETS_GAP;
  const areaX = width - widgetsRight - SIDE_MARGIN > MIN_AREA_WIDTH ? widgetsRight : SIDE_MARGIN;
  const w = Math.min(size.w, width - areaX - SIDE_MARGIN);
  const h = Math.min(size.h, height - MENU_BAR_HEIGHT - DOCK_HEIGHT - 30);
  const offset = (cascadeIndex % CASCADE_LENGTH) * CASCADE_STEP;
  const x = Math.min(width - w - SIDE_MARGIN, areaX + Math.max(0, (width - areaX - SIDE_MARGIN - w) / 2) + offset);
  const y = Math.min(height - DOCK_HEIGHT - h, MENU_BAR_HEIGHT + 18 + offset);
  return { x, y, w, h };
}
