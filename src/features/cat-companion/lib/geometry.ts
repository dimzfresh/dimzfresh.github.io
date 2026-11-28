import type { RefObject } from 'react';

export type Point = { x: number; y: number };

type ElementRef = RefObject<HTMLElement | null>;

export function pointInStage(stageRef: ElementRef, clientX: number, clientY: number): Point | null {
  const stage = stageRef.current?.getBoundingClientRect();
  if (!stage) return null;
  return { x: clientX - stage.left, y: clientY - stage.top };
}

export function catAnchor(catRef: ElementRef, stageRef: ElementRef, heightRatio: number): Point | null {
  const cat = catRef.current?.getBoundingClientRect();
  const stage = stageRef.current?.getBoundingClientRect();
  if (!cat || !stage) return null;
  return { x: cat.left - stage.left + cat.width / 2, y: cat.top - stage.top + cat.height * heightRatio };
}
