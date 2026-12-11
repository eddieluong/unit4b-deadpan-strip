import * as CS from './chibi_skin.js';
import * as OSV from '../rig_v3.js';
import * as ONN from '../rig_nana.js';
export const SV = { ...CS, COL: OSV.COL, drawSteve: CS.drawSteve, FACES: CS.FACES, POSES: CS.POSES };
export const NN = { drawNana: CS.drawNana, POSES: CS.NANA_POSES, FACES: CS.NANA_FACES, COL: ONN.COL, drawHand: CS.drawHand, HAND_SHAPES: CS.HAND_SHAPES, measure: p => CS.measure(p, 'nana') };
