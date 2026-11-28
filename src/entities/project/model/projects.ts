import { calenduy } from './cases/calenduy';
import { heySasha } from './cases/heysasha';
import { hypso } from './cases/hypso';
import { seance } from './cases/seance';
import type { Project } from './types';

/** Порядок кейсов в доке, меню и на домашнем экране. */
export const projects: readonly Project[] = [hypso, calenduy, heySasha, seance];
